import React, { useContext } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MyContext } from './ContextProvider';

function MovieDetail() {
    const { id } = useParams();
    const { movie, changeDate, getNameProducerById, getNameDirector, getNameStarById, loading } = useContext(MyContext);

    const currentMovie = movie.find(m => String(m.id) === String(id));

    if (loading) return <div className="container py-5 text-center"><p>Loading details...</p></div>;
    if (!currentMovie) return <div className="container py-5 text-center"><h3>Movie not found!</h3><Link to="/" className="btn btn-primary mt-2">Back to Home</Link></div>;

    return (
        <div className="container py-4">
            <Link to="/" className="btn btn-outline-secondary mb-3">← Back to movies</Link>
            <div className="card shadow-lg">
                <div className="row g-0">
                    <div className="col-md-5">
                        <img src={currentMovie.poster} alt={currentMovie.title} className="img-fluid rounded-start h-100" style={{ objectFit: 'cover', minHeight: '350px' }} />
                    </div>
                    <div className="col-md-7">
                        <div className="card-body p-4">
                            <h2 className="card-title">{currentMovie.title}</h2>
                            <p className="text-muted"><span className="badge bg-primary me-2">{currentMovie.genre}</span> {currentMovie.duration} mins · ★ {currentMovie.rating}/10</p>
                            
                            <hr />
                            <p className="card-text">{currentMovie.description || 'No description provided.'}</p>
                            
                            <ul className="list-group list-group-flush mb-3">
                                <li className="list-group-item"><strong>Producer:</strong> {getNameProducerById(currentMovie.producerId)}</li>
                                <li className="list-group-item"><strong>Director:</strong> {getNameDirector(currentMovie.directorId)}</li>
                                <li className="list-group-item"><strong>Release Date:</strong> {changeDate(currentMovie.releaseDate)}</li>
                                <li className="list-group-item">
                                    <strong>Cast / Stars:</strong>{' '}
                                    {currentMovie.starIds && currentMovie.starIds.length > 0 
                                        ? currentMovie.starIds.map(sid => getNameStarById(sid)).join(', ')
                                        : 'No stars added.'}
                                </li>
                                <li className="list-group-item text-success fw-bold fs-5">Ticket Price: ${currentMovie.price}</li>
                            </ul>

                            <div className="d-flex gap-2">
                                <Link to={`/movie/edit/${currentMovie.id}`} className="btn btn-warning">Edit Movie</Link>
                                <Link to={`/movie/${currentMovie.id}/add-stars`} className="btn btn-outline-primary">Manage Stars</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MovieDetail;