import { useContext } from "react";
import { IcqContext } from "../utils/context.ts";

interface Props {
    size?: string;
}

const Avatar = ({ size }: Props) => {
    const { user, changeAvatar } = useContext(IcqContext);

    const handleClick = () => {
        const url = prompt("Enter new avatar url");
        if (url && changeAvatar) {
            changeAvatar(url);
        }
    };

    return (
        <img
            onClick={handleClick}
            className={`user-avatar ${size ?? ""}`}
            src={user.avatar}
            alt={user.name}
            style={{ cursor: "pointer" }}
        />
    );
};

export default Avatar;
