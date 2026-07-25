import { useEffect, useState } from "react";
import { getAllAvatar, searchAvatars, updateUserAvatar } from "../../API/AvatarAPi";

function Avatar({onClose, onAvatarUpdate}) {
    const [avatar, setAvatar] = useState([]);
    const [search, setSearch] = useState("");
    const [selectAvatar, setSelectAvatar] = useState("");

    const loadAvatar = async () => {
        const data = await getAllAvatar();

        setAvatar(data);
    };


    useEffect(() => {
        loadAvatar();
    }, []);

    const handleSearch = async (value) => {
        setSearch(value);

        if (value.trim() === "") {
            loadAvatar();
        } else {
            const data = await searchAvatars(value);
            setAvatar(data);
        }
    };

    const selectedAvatar = async () => {
        // console.log(selectAvatar);
        
        try {
            await updateUserAvatar(selectAvatar);
            onAvatarUpdate(selectAvatar);
            onClose();
        } catch (err) {
            console.error(err);
            alert("Error updating avatar");
        }
    };

    return (
        <>
            <div className="avatarpage">
                <h3>Select Avatar</h3>
                <div className="select">
                    <input
                        type="text"
                        placeholder="Search avatar..."
                        value={search}
                        onChange={(e) => handleSearch(e.target.value)}
                    />

                    {
                        selectAvatar !=null && selectAvatar !=="" &&
                        (
                        <button className="selected"
                        onClick={() => selectedAvatar(selectAvatar)}>OK</button>
                        )
                    }

                </div>

                <div className="avatar-grid">
                    {avatar.map((a) => (
                        <img
                            key={a.id || a.imageUrl}
                            src={a.imageUrl}
                            className={`avatar ${selectAvatar === a.imageUrl ? "active" : ""}`}
                            alt="avatar"
                            onClick={() => setSelectAvatar(a.imageUrl)}
                        />
                    ))}



                </div>
            </div>

        </>
    );
}

export default Avatar;
