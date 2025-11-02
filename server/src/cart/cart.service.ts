import { BadRequestException, ConflictException, Inject, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { Request } from 'express';
import { Prisma, Product, sizeEnum } from 'generated/prisma';
import { PrismaService } from 'src/prisma/prisma.service';
import { ProductService } from 'src/product/product.service';
import { UserService } from 'src/user/user.service';

export interface CartItem {
    id: string;
    productId: string;
    name?: string;
    price: number;
    quantity: number;
    size: sizeEnum;
    product?: any;
}

export interface CartResponse {
    items: CartItem[];
    total: number;
    itemsCount: number;
}

@Injectable()
export class CartService {
    constructor(private readonly prisma: PrismaService, private readonly userService: UserService) { }

    private async getCartAuth(userId: string) {
        const user = await this.userService.getById(userId)
        if (!user) {
            throw new UnauthorizedException('Ошибка авторизации. Попробуйте позже!')
        }
        const cart = await this.prisma.cart.findUnique({
            where: {
                userId: user.id
            },

            include: {
                product: {
                    include: {
                        product: {
                            include: {
                                sizes: true
                            }
                        }
                    },
                    orderBy: {
                        assignedAt: 'desc'
                    }
                }
            }
        })
        if (!cart) {
            return this.createEmptyCartResponse()
        }

        const items: CartItem[] = cart.product.map(item => ({
            id: item.id,
            productId: item.productId,
            name: item.product.name,
            price: item.price,
            quantity: item.quantity,
            size: item.size,
            product: item.product
        }));
        return this.calculateCartTotals(items)
    }

    private async getCartUnauth(req: Request) {
        if (!req.session.cart) {
            req.session.cart = { products: [] }
            await this.saveSession(req)
            this.createEmptyCartResponse();
        }
        const items: CartItem[] = await Promise.all(
            req.session.cart.products.map(async (item) => {
                const product = await this.prisma.product.findUnique({
                    where: { id: item.id },
                    include: { sizes: true }
                });

                return {
                    id: item.id, // или генерировать временный ID для unauth
                    productId: item.id,
                    name: product?.name || 'Unknown Product',
                    price: item.price,
                    quantity: item.quantity,
                    size: item.size,
                    product: product
                };
            })
        );

        return this.calculateCartTotals(items);

    }

    async getCart(req: Request): Promise<CartResponse> {
        if (!!req.session.user?.id) {
            return this.getCartAuth(req.session.user.id)
        } else {
            return this.getCartUnauth(req)
        }
    }

    async addItem(req: Request, productId: string, size: sizeEnum): Promise<CartResponse> {
        const product = await this.prisma.product.findUnique({
            where: { id: productId },
            include: { sizes: true }
        });

        if (!product) {
            throw new NotFoundException('Продукта с таким идентификатором не существует.');
        }

        const isSizeExists = product.sizes.find(v => v.size === size)

        if (!isSizeExists) {
            throw new NotFoundException(`Извините, размер ${size} закончился.`)
        }

        console.log('ya tut')

        if (!!req.session.user) {
            await this.addItemAuthorized(product, size, req.session.user.id)
        } else {
            await this.addItemUnauth(req, product, size)
        }
        console.log('ya tutta')
        return await this.getCart(req)
    }

    private async addItemAuthorized(product: Prisma.ProductGetPayload<{ include: { sizes: true } }>, size: sizeEnum, userId: string) {
        const user = await this.userService.getById(userId)
        if (!user || !user.cart?.id) {
            throw new UnauthorizedException('Ошибка авторизации. Попробуйте позже.')
        }

        const cartItem = await this.prisma.productOnCart.findFirst({
            where: {
                productId: product.id,
                cartId: user.cart.id,
                size: size
            }
        });

        const currentQuantityInCart = cartItem ? cartItem.quantity : 0
        const storeProductSize = product.sizes.find(v => v.size === size)
        const storeProductQuantity = storeProductSize ? storeProductSize.quantity : 0
        if (storeProductQuantity <= currentQuantityInCart) {
            throw new BadRequestException(`Не так много! Доступно ${storeProductQuantity}.`);
        }

        if (cartItem) {
            return await this.prisma.productOnCart.update({
                where: {
                    id: cartItem.id
                },
                data: {
                    quantity: cartItem.quantity + 1
                },
                include: {
                    product: {
                        include: { sizes: true }
                    }
                }
            })
        } else {
            return await this.prisma.productOnCart.create({
                data: {
                    cartId: user.cart.id,
                    productId: product.id,
                    size,
                    price: product.price,
                    quantity: 1
                },
                include: {
                    product: {
                        include: { sizes: true }
                    }
                }
            })

        }
    }

    private async addItemUnauth(req: Request, product: Prisma.ProductGetPayload<{ include: { sizes: true } }>, size: sizeEnum) {
        if (!req.session.cart) {
            req.session.cart = {
                products: []
            };
        }

        const existingItem = req.session.cart.products.find(
            item => item.id === product.id && item.size === size
        );

        if (existingItem) {
            // Проверяем количество на складе
            const productSize = product?.sizes.find(s => s.size === size);
            if (productSize && productSize.quantity <= existingItem.quantity) {
                throw new BadRequestException(`Не так много! Доступно: ${productSize.quantity}`);
            }

            existingItem.quantity += 1;
        } else {
            req.session.cart.products.push({
                id: product.id,
                quantity: 1,
                price: product.price,
                size: size
            });
        }
        // 
        await this.saveSession(req);
        console.log(req.session.cart.products)

        return {

            cart: req.session.cart.products
        };
    }

    async removeItem(req: Request, prodId: string, size: sizeEnum): Promise<CartResponse> {
        const product = await this.prisma.product.findUnique({
            where: { id: prodId },
            include: { sizes: true }
        });

        if (!product) {
            throw new NotFoundException('Продукта с таким идентификатором не найдено!');
        }

        if (!!req.session.user) {
            await this.remvoeItemAuth(req, prodId, size)
        } else {
            await this.removeItemUnauth(req, product, size)
        }
        return this.getCart(req)
    }

    private async remvoeItemAuth(req: Request, prodId: string, size: sizeEnum) {
        const user = await this.userService.getById(req.session.user?.id as string)
        if (!user || !user.cart?.id) {
            throw new UnauthorizedException('Проблема авторизации. Попробйте позже!')
        }

        const productInCart = await this.prisma.productOnCart.findFirst({
            where: {
                productId: prodId,
                size: size,
                cartId: user.cart.id
            }
        })

        if (!productInCart) {
            throw new NotFoundException('Такого продукта нет в корзине.')
        }

        if (productInCart.quantity <= 1) {
            return await this.prisma.productOnCart.delete({
                where: {
                    id: productInCart.id
                }
            })
        } else {
            return await this.prisma.productOnCart.update({
                where: {
                    id: productInCart.id
                },
                data: {
                    quantity: productInCart.quantity - 1
                }
            })
        }
    }

    private async removeItemUnauth(req: Request, product: Prisma.ProductGetPayload<{ include: { sizes: true } }>, size: sizeEnum) {
        if (!req.session.cart) {
            req.session.cart = {
                products: []
            };
        }

        const existingItem = req.session.cart.products.find(
            item => item.id === product.id && item.size === size
        );

        if (!existingItem) {
            throw new NotFoundException("Такого продукта нет в корзине.")
        }

        if (existingItem.quantity > 1) {
            existingItem.quantity -= 1
        } else {
            req.session.cart.products = req.session.cart.products.filter(
                item => !(item.id === product.id && item.size === size)
            );
        }


        await this.saveSession(req);

        return {

            cart: req.session.cart.products
        };
    }

    async deleteItem(req: Request, id: string, size: sizeEnum) {
        const product = await this.prisma.product.findUnique({
            where: { id },
            include: { sizes: true }
        });

        if (!product) {
            throw new NotFoundException('Продукта с таким идентификатором не найдено.');
        }
        // -------------------------------------------------------------------------------------
        if (!!req.session.user) {
            const user = await this.userService.getById(req.session.user?.id as string)
            if (!user || !user.cart?.id) {
                throw new UnauthorizedException('Ошибка авторизации. Попробуйте позже!')
            }

            const productInCart = await this.prisma.productOnCart.findFirst({
                where: {
                    productId: id,
                    size: size,
                    cartId: user.cart.id
                }
            })

            if (!productInCart) {
                throw new NotFoundException('Такого продукта нет в корзине.')
            }


            await this.prisma.productOnCart.delete({
                where: {
                    id: productInCart.id
                }
            })

        } else {
            if (!req.session.cart) {
                req.session.cart = {
                    products: []
                };
            }

            const existingItem = req.session.cart.products.find(
                item => item.id === product.id && item.size === size
            );

            if (!existingItem) {
                throw new NotFoundException('Такого продукта нет в корзине.')
            }


            req.session.cart.products = req.session.cart.products.filter(
                item => !(item.id === product.id && item.size === size)
            );



            await this.saveSession(req);
        }
        //------------------------------------------------------------------------------------------------------ 
        return this.getCart(req)
    }

    private calculateCartTotals(items: CartItem[]): CartResponse {
        const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const itemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

        return {
            items,
            total,
            itemsCount
        };
    }

    private createEmptyCartResponse(): CartResponse {
        return {
            items: [],
            total: 0,
            itemsCount: 0
        };
    }

    async mergeCart(req: Request, userId: string) {
        if (req.session.user?.id) {
            throw new ConflictException('Проблемы с авторизацией. Попробуйте войти.')
        }

        const cart = req.session.cart?.products

        if (!cart || cart.length === 0) {
            return this.createEmptyCartResponse()
        }

        const emptyUserCart = await this.prisma.cart.findUnique({
            where: {
                userId
            }
        })

        if (!emptyUserCart) {
            throw new BadRequestException('Корзина пользователя не найдена.')
        }

        const newCart = cart.map(v => ({
            productId: v.id,
            price: v.price,
            quantity: v.quantity,
            size: v.size,
            cartId: emptyUserCart.id

        }))

        const mergedCart = await this.prisma.productOnCart.createMany({
            data: newCart,
            skipDuplicates: false
        })

        console.log(mergedCart)

        req.session.cart = {
            products: []
        }

        return mergedCart
    }

    private saveSession(req: Request) {
        return new Promise((resolve, reject) => {
            req.session.save((err) => {
                if (err) {
                    console.error('Error saving session:', err);
                    reject({ error: 'Failed to save session' });
                } else {
                    resolve({ message: 'Session saved successfully' });
                }
            });
        });
    }
    private destroySession(req: Request): Promise<void> {
        return new Promise((resolve, reject) => {
            req.session.destroy((err) => {
                if (err) {
                    console.error('Error destroying session:', err);
                    reject(new Error('Failed to destroy session'));
                } else {
                    resolve();
                }
            });
        });
    }

    async cleanCart(req: Request) {
        const cart = await this.getCart(req)
        try {
            cart.items.forEach((item) => this.deleteItem(req, item.id, item.size))
        } catch (error) {
            throw error
        }
    }
}
