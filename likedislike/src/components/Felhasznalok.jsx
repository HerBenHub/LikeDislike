const Felhasznalok = ({ name, email, picture, likeCount, dislikeCount, onLike, onDislike }) => {
    return (
        <div className="user-card">
            <img
                className="avatar"
                src={picture.large}
                alt={`${name.first} ${name.last}`}
            />
            <div className="user-info">
                <h2 className="user-name">{name.title} {name.first} {name.last}</h2>
                <p className="user-email">{email}</p>
            </div>
            <button className="like-button" onClick={onLike}>Like {likeCount}</button>
            <button className="dislike-button" onClick={onDislike}>Dislike {dislikeCount}</button>
        </div>
    );
};


export default Felhasznalok;