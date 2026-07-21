import axios from 'axios';
import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { MyContext } from './ContextProvider';

function Home() {
    const {
        movie,
        setMovie,
        loading,
        error,
        changeDate,
        getNameProducerById,
        getNameDirector,
        getNameStarById,
    } = useContext(MyContext);

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedGenre, setSelectedGenre] = useState('');

    const uniqueGenres = [...new Set(movie.map((m) => m.genre).filter(Boolean))];

    const filteredMovies = movie.filter((m) => {
        const matchesSearch = m.title?.toLowerCase().includes(searchTerm.toLowerCase().trim());
        const matchesGenre = selectedGenre === '' || m.genre === selectedGenre;
        return matchesSearch && matchesGenre;
    });

    // Chức năng Xóa phim (Delete API)
    const handleDeleteMovie = async (id, title) => {
        if (window.confirm(`Bạn có chắc muốn xóa phim "${title}"?`)) {
            try {
                await axios.delete(`http://localhost:9999/movies/${id}`);
                setMovie((prev) => prev.filter((m) => String(m.id) !== String(id)));
            } catch (err) {
                alert("Xóa phim thất bại! Vui lòng thử lại.");
            }
        }
    };

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-primary" role="status"></div>
                <p className="mt-2 fw-bold">Đang tải danh sách phim…</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container py-5 text-center">
                <div className="alert alert-danger">{error}</div>
            </div>
        );
    }

    return (
        <div className="container py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1>Movie Management</h1>
                <Link to="/movie/add" className="btn btn-success fw-bold">
                    + Add New Movie
                </Link>
            </div>

            {/* Thanh Tìm kiếm & Bộ lọc */}
            <div className="row g-3 mb-4 bg-light p-3 rounded shadow-sm">
                <div className="col-12 col-md-7">
                    <label className="form-label fw-bold">Search Movie</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Nhập tên phim để tìm..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="col-12 col-md-5">
                    <label className="form-label fw-bold">Filter by Genre</label>
                    <select
                        className="form-select"
                        value={selectedGenre}
                        onChange={(e) => setSelectedGenre(e.target.value)}
                    >
                        <option value="">All Genres (Tất cả thể loại)</option>
                        {uniqueGenres.map((genre) => (
                            <option key={genre} value={genre}>
                                {genre}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {filteredMovies.length === 0 ? (
                <div className="text-center py-5">
                    <p className="text-muted fs-5">Không tìm thấy phim phù hợp.</p>
                </div>
            ) : (
                <div className="row g-4">
                    {filteredMovies.map((m) => (
                        <div className="col-12 col-md-6 col-lg-4" key={m.id}>
                            <div className="card h-100 shadow-sm">
                                <img
                                    src={m.poster}
                                    className="card-img-top"
                                    alt={m.title}
                                    style={{ height: 260, objectFit: 'cover' }}
                                />
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title mb-1">{m.title}</h5>
                                    <p className="text-muted mb-2">
                                        <span className="badge bg-secondary me-1">{m.genre}</span> · {m.duration} min · ★ {m.rating}
                                    </p>

                                    <ul className="list-unstyled small mb-3">
                                        <li><strong>Producer:</strong> {getNameProducerById(m.producerId)}</li>
                                        <li><strong>Director:</strong> {getNameDirector(m.directorId)}</li>
                                        <li><strong>Release date:</strong> {changeDate(m.releaseDate)}</li>
                                        <li>
                                            <strong>Stars:</strong>{' '}
                                            {m.starIds && m.starIds.length > 0
                                                ? m.starIds.map((sid) => getNameStarById(sid)).filter(Boolean).join(', ')
                                                : 'No stars added'}
                                        </li>
                                    </ul>

                                    <p className="fw-bold mb-3">${m.price} / seat</p>

                                    <div className="mt-auto d-flex flex-column gap-2">
                                        <div className="btn-group w-100">
                                            <Link to={`/movie/${m.id}`} className="btn btn-outline-primary btn-sm">
                                                Detail
                                            </Link>
                                            <Link to={`/movie/edit/${m.id}`} className="btn btn-outline-warning btn-sm">
                                                Edit
                                            </Link>
                                            <button
                                                onClick={() => handleDeleteMovie(m.id, m.title)}
                                                className="btn btn-outline-danger btn-sm"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                        <Link to={`/movie/${m.id}/add-stars`} className="btn btn-primary btn-sm">
                                            Manage Stars
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Home;