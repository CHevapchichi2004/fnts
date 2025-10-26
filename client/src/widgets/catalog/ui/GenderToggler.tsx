import { FC } from "react";
import { GenderEnum } from "../../../features/catalog/models/types/gender.enum";

interface IGenderTogglerProps {
    setGender: React.Dispatch<React.SetStateAction<GenderEnum>>
    gender: GenderEnum
}

export const GenderToggler: FC<IGenderTogglerProps> = ({ gender, setGender }) => {
    return (
        <div className="size-switcher">
            <ul className="choise_windows">
                <li
                    className={`choise_window ${gender === GenderEnum.MALE ? 'selected' : ''}`}
                    onClick={() => setGender(GenderEnum.MALE)}
                >
                    FOR HIM
                </li>
                <li
                    className={`choise_window ${gender === GenderEnum.FEMALE ? 'selected' : ''}`}
                    onClick={() => setGender(GenderEnum.FEMALE)}
                >
                    FOR HER
                </li>
            </ul>
        </div>
    )
}