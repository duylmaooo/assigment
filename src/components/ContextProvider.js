import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react';

export const MyContext = createContext();

function ContextProvider({ children }) {
    const [producer, setProducer] = useState([]);
    const [director, setDirector] = useState([]);
    const [star, setStar] = useState([]);
    const [movie, setMovie] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchAllData = async () => {
        setLoading(true);
        setError(null);
        try {
            const [producerData, directorData, starData, movieData] = await Promise.all([
                axios.get('http://localhost:9999/producers'),
                axios.get('http://localhost:9999/directors'),
                axios.get('http://localhost:9999/stars'),
                axios.get('http://localhost:9999/movies')
            ]);

            setProducer(producerData.data || []);
            setDirector(directorData.data || []);
            setStar(starData.data || []);
            setMovie(movieData.data || []);
        } catch (err) {
            console.error("Lỗi khi tải dữ liệu từ server:", err);
            setError("Không thể kết nối đến server (json-server). Hãy kiểm tra lại port 9999!");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAllData();
    }, []);

    const changeDate = (date) => {
        if (!date || typeof date !== 'string' || !date.includes('-')) return '—';
        const parts = date.split('-');
        if (parts.length !== 3) return date;
        const [year, month, day] = parts;
        return `${day}/${month}/${year}`;
    };

    const getNameProducerById = (proId) => {
        if (!proId) return '—';
        const pro = producer.find(p => String(p.id) === String(proId));
        return pro ? pro.name : '—';
    };

    const getNameDirector = (dirId) => {
        if (!dirId) return '—';
        const dir = director.find(d => String(d.id) === String(dirId));
        return dir ? dir.fullname : '—';
    };

    const getNameStarById = (starId) => {
        if (!starId) return 'Unknown star';
        const s = star.find(str => String(str.id) === String(starId));
        return s ? s.fullname : 'Unknown star';
    };

    const data = {
        producer, setProducer,
        director, setDirector,
        star, setStar,
        movie, setMovie,
        loading, error,
        changeDate,
        getNameProducerById,
        getNameDirector,
        getNameStarById,
        fetchAllData
    };

    return (
        <MyContext.Provider value={data}>
            {children}
        </MyContext.Provider>
    );
}

export default ContextProvider;