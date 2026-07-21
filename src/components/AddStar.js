import axios from 'axios';
import React, { useContext, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MyContext } from './ContextProvider';

function AddStar() {
    const { id } = useParams();
    const { movie, setMovie, star, setStar, getNameStarById, loading } = useContext(MyContext);
    const [newStarName, setNewStarName] = useState('');
    const [error, setError] = useState('');

    const currentMovie = movie.find((m) => String(m.id) === String(id));
    const starIds = currentMovie?.starIds || [];

    const updateMovieStars = async (nextStarIds) => {
        try {
            const res = await axios.patch(`http://localhost:9999/movies/${id}`, {
                starIds: nextStarIds,
            });
            setMovie((prev) =>
                prev.map((m) => (String(m.id) === String(id) ? res.data : m)),
            );
        } catch (err) {
            console.error("Lỗi cập nhật diễn viên:", err);
        }
    };

    const toggleStar = (starId) => {
        const isLinked = starIds.some((sid) => String(sid) === String(starId));
        const nextStarIds = isLinked
            ? starIds.filter((sid) => String(sid) !== String(starId))
            : [...starIds, String(starId)];
        updateMovieStars(nextStarIds);
    };

    const handleAddNewStar = async (e) => {
        e.preventDefault();
        if (!newStarName.trim()) {
            setError('Enter a name for the new star.');
            return;
        }
        setError('');
        try {
            const created = await axios.post('http://localhost:9999/stars', {
                fullname: newStarName.trim(),
            });
            setStar((prev) => [...prev, created.data]);
            await updateMovieStars([...starIds, String(created.data.id)]);
            setNewStarName('');
        } catch (err) {
            console.error("Lỗi khi thêm mới diễn viên:", err);
        }
    };

    if (loading) return <div className="container py-4 text-center"><p>Loading...</p></div>;
    if (!currentMovie) return <div className="container py-4 text-center"><p className="text-danger">Movie not found!</p><Link to="/">Back to Home</Link></div>;

    return (
        <div className="container py-4">
            <Link to="/" className="btn btn-outline-secondary btn-sm mb-3">← Back to movies</Link>
            <h1 className="mb-1">{currentMovie.title}</h1>
            <p className="text-muted mb-4">Manage the cast for this movie.</p>

            <div className="row">
                <div className="col-md-6 mb-4">
                    <h5>Current stars</h5>
                    {starIds.length === 0 ? (
                        <p className="text-muted">No stars added yet.</p>
                    ) : (
                        <ul className="list-group">
                            {starIds.map((sid) => (
                                <li key={sid} className="list-group-item d-flex justify-content-between align-items-center">
                                    {getNameStarById(sid)}
                                    <button className="btn btn-sm btn-outline-danger" onClick={() => toggleStar(sid)}>Remove</button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <div className="col-md-6 mb-4">
                    <h5>All stars</h5>
                    <ul className="list-group mb-4" style={{ maxHeight: '250px', overflowY: 'auto' }}>
                        {star.map((s) => {
                            const linked = starIds.some((sid) => String(sid) === String(s.id));
                            return (
                                <li key={s.id} className="list-group-item d-flex justify-content-between align-items-center">
                                    {s.fullname}
                                    <button className={`btn btn-sm ${linked ? 'btn-outline-secondary' : 'btn-outline-primary'}`} onClick={() => toggleStar(s.id)}>
                                        {linked ? 'Linked' : 'Add to movie'}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>

                    <h5>Add a new star</h5>
                    <form className="d-flex gap-2" onSubmit={handleAddNewStar}>
                        <input type="text" className="form-control" placeholder="Full name" value={newStarName} onChange={(e) => setNewStarName(e.target.value)} />
                        <button type="submit" className="btn btn-primary text-nowrap">Add star</button>
                    </form>
                    {error && <p className="text-danger mt-2 mb-0">{error}</p>}
                </div>
            </div>
        </div>
    );
}

export default AddStar;