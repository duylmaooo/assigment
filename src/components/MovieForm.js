import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MyContext } from './ContextProvider';

function MovieForm() {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const { producer, director, setMovie } = useContext(MyContext);

    const [formData, setFormData] = useState({
        title: '',
        genre: '',
        duration: '',
        rating: '',
        price: '',
        releaseDate: '',
        poster: '',
        description: '',
        producerId: '',
        directorId: '',
        starIds: []
    });

    const [error, setError] = useState('');

    useEffect(() => {
        if (isEdit) {
            axios.get(`http://localhost:9999/movies/${id}`)
                .then(res => setFormData(res.data))
                .catch(() => setError('Không thể lấy thông tin phim để chỉnh sửa.'));
        }
    }, [id, isEdit]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.title.trim() || !formData.genre.trim() || !formData.price) {
            setError('Vui lòng điền đầy đủ Tên phim, Thể loại và Giá.');
            return;
        }

        try {
            if (isEdit) {
                // PUT Request cho Chỉnh sửa
                const res = await axios.put(`http://localhost:9999/movies/${id}`, formData);
                setMovie(prev => prev.map(m => String(m.id) === String(id) ? res.data : m));
                navigate(`/movie/${id}`);
            } else {
                // POST Request cho Thêm mới
                const res = await axios.post('http://localhost:9999/movies', {
                    ...formData,
                    duration: Number(formData.duration),
                    rating: Number(formData.rating),
                    price: Number(formData.price),
                    starIds: []
                });
                setMovie(prev => [...prev, res.data]);
                navigate('/');
            }
        } catch (err) {
            setError('Lưu dữ liệu thất bại. Vui lòng kiểm tra lại!');
        }
    };

    return (
        <div className="container py-4" style={{ maxWidth: '650px' }}>
            <h2 className="mb-4">{isEdit ? 'Edit Movie' : 'Add New Movie'}</h2>
            
            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit} className="bg-light p-4 rounded shadow-sm">
                <div className="mb-3">
                    <label className="form-label font-weight-bold">Movie Title *</label>
                    <input type="text" className="form-control" name="title" value={formData.title} onChange={handleChange} required />
                </div>

                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label className="form-label">Genre *</label>
                        <input type="text" className="form-control" name="genre" value={formData.genre} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label className="form-label">Price ($) *</label>
                        <input type="number" className="form-control" name="price" value={formData.price} onChange={handleChange} required />
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-4 mb-3">
                        <label className="form-label">Duration (min)</label>
                        <input type="number" className="form-control" name="duration" value={formData.duration} onChange={handleChange} />
                    </div>
                    <div className="col-md-4 mb-3">
                        <label className="form-label">Rating (1-10)</label>
                        <input type="number" step="0.1" className="form-control" name="rating" value={formData.rating} onChange={handleChange} />
                    </div>
                    <div className="col-md-4 mb-3">
                        <label className="form-label">Release Date</label>
                        <input type="date" className="form-control" name="releaseDate" value={formData.releaseDate} onChange={handleChange} />
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label className="form-label">Producer</label>
                        <select className="form-select" name="producerId" value={formData.producerId} onChange={handleChange}>
                            <option value="">-- Select Producer --</option>
                            {producer.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                    </div>
                    <div className="col-md-6 mb-3">
                        <label className="form-label">Director</label>
                        <select className="form-select" name="directorId" value={formData.directorId} onChange={handleChange}>
                            <option value="">-- Select Director --</option>
                            {director.map(d => <option key={d.id} value={d.id}>{d.fullname}</option>)}
                        </select>
                    </div>
                </div>

                <div className="mb-3">
                    <label className="form-label">Poster Image URL</label>
                    <input type="text" className="form-control" name="poster" value={formData.poster} onChange={handleChange} placeholder="https://..." />
                </div>

                <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea className="form-control" rows="3" name="description" value={formData.description} onChange={handleChange}></textarea>
                </div>

                <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary">{isEdit ? 'Save Changes' : 'Create Movie'}</button>
                    <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>Cancel</button>
                </div>
            </form>
        </div>
    );
}

export default MovieForm;