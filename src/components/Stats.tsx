import Avatar from "./Avatar.tsx";
import { useContext } from "react";
import { IcqContext } from "../utils/context.ts";

const Stats = () => {
    const { user, stats, setStats } = useContext(IcqContext);

    const handleFollowersClick = () => {
        setStats(prev => ({
            ...prev,
            followers: prev.followers > 0 ? prev.followers - 1 : 0
        }));
    };

    const handleFollowersContext = (e: React.MouseEvent) => {
        e.preventDefault();
        setStats(prev => ({ ...prev, followers: prev.followers + 1 }));
    };

    const handleFollowingClick = () => {
        setStats(prev => ({
            ...prev,
            following: prev.following > 0 ? prev.following - 1 : 0
        }));
    };

    const handleFollowingContext = (e: React.MouseEvent) => {
        e.preventDefault();
        setStats(prev => ({ ...prev, following: prev.following + 1 }));
    };

    return (
        <div className={"user-stats"}>
            <div>
                <Avatar />
                <p>Name: {user.name}</p>
            </div>
            <div className={"stats"}>
                <div
                    onClick={handleFollowersClick}
                    onContextMenu={handleFollowersContext}
                    style={{ cursor: "pointer" }}
                >
                    Followers: {stats.followers}
                </div>
                <div
                    onClick={handleFollowingClick}
                    onContextMenu={handleFollowingContext}
                    style={{ cursor: "pointer" }}
                >
                    Following: {stats.following}
                </div>
            </div>
        </div>
    );
};

export default Stats;
