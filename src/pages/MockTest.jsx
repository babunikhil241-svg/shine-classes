import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';

const MockTest = ({ testSlug }) => {
    const [questions, setQuestions] = useState([]);
    const [currentIdx, setCurrentIdx] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [isFinished, setIsFinished] = useState(false);
    const [loading, setLoading] = useState(true);
    const [lang, setLang] = useState('hi');

    useEffect(() => {
    axios.get(`http://127.0.0.1/shine-api/fetch_quiz.php?test_slug=${testSlug}`)
        .then(res => {
            console.log("Data from API:", res.data); // इसे Console में चेक करें (F12 दबाकर)
            setQuestions(res.data);
            setLoading(false);
        })
}, [testSlug]);
   

    if (loading) return <div style={styles.center}><h3>Loading Test Questions...</h3></div>;

    // 1. अगर सवाल नहीं मिले तो ये मैसेज दिखाओ (Crash होने से बचाएगा)
    if (questions.length === 0) {
        return (
            <div style={styles.wrapper}>
                <div style={styles.card}>
                    <AlertCircle size={50} color="orange" />
                    <h2>No Questions Found!</h2>
                    <p>डेटाबेस में इस टेस्ट के लिए कोई सवाल नहीं मिले।</p>
                </div>
            </div>
        );
    }

    const currentQ = questions[currentIdx];

    const handleSelect = (optionIdx) => {
        setSelectedAnswers({ ...selectedAnswers, [currentIdx]: optionIdx });
    };

    const calculateScore = () => {
        let score = 0;
        questions.forEach((q, idx) => {
            if (selectedAnswers[idx] === parseInt(q.correct)) score++;
        });
        return score;
    };

    if (isFinished) {
        return (
            <div style={styles.wrapper}>
                <div style={styles.resultCard}>
                    <CheckCircle size={60} color="green" />
                    <h2>टेस्ट पूरा हुआ!</h2>
                    <h1>आपका स्कोर: {calculateScore()} / {questions.length}</h1>
                    <button onClick={() => window.location.reload()} style={styles.submitBtn}>फिर से कोशिश करें</button>
                </div>
            </div>
        );
    }

    // 2. ऑप्शंस निकालते समय भी सेफ्टी चेक लगाएं
    const currentOptions = lang === 'hi' ? currentQ?.options_hi : currentQ?.options_en;

    return (
        <div style={styles.wrapper}>
            <div style={styles.topBar}>
                <span>सॉल्व किए गए: {Object.keys(selectedAnswers).length} / {questions.length}</span>
                <button onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')} style={styles.langBtn}>
                    {lang === 'hi' ? 'Switch to English' : 'हिंदी में बदलें'}
                </button>
            </div>

            <div style={styles.card}>
                <span style={styles.qNum}>Question {currentIdx + 1}</span>
                <h3 style={styles.qText}>{lang === 'hi' ? currentQ?.q_hi : currentQ?.q_en}</h3>
                
                <div style={styles.optionsGrid}>
                    {currentOptions && currentOptions.map((opt, i) => (
                        <div 
                            key={i} 
                            onClick={() => handleSelect(i)}
                            style={selectedAnswers[currentIdx] === i ? styles.selectedOption : styles.option}
                        >
                            {opt}
                        </div>
                    ))}
                </div>

                <div style={styles.footer}>
                    <button 
                        disabled={currentIdx === 0} 
                        onClick={() => setCurrentIdx(currentIdx - 1)}
                        style={currentIdx === 0 ? styles.disabledBtn : styles.navBtn}
                    >
                        Previous
                    </button>

                    {currentIdx === questions.length - 1 ? (
                        <button onClick={() => setIsFinished(true)} style={styles.submitBtn}>Submit Test</button>
                    ) : (
                        <button onClick={() => setCurrentIdx(currentIdx + 1)} style={styles.navBtn}>
                            Next <ArrowRight size={16} />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

const styles = {
    wrapper: { maxWidth: '800px', margin: '50px auto', padding: '20px', fontFamily: 'sans-serif' },
    center: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' },
    topBar: { display: 'flex', justifyContent: 'space-between', marginBottom: '15px', alignItems: 'center', fontWeight: 'bold' },
    card: { background: '#fff', padding: '35px', borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', textAlign: 'left', position: 'relative' },
    qNum: { background: '#eee', padding: '4px 12px', borderRadius: '10px', fontSize: '12px', marginBottom: '10px', display: 'inline-block' },
    qText: { fontSize: '22px', marginBottom: '25px', color: '#1a1a2e', lineHeight: '1.4' },
    optionsGrid: { display: 'grid', gap: '12px' },
    option: { padding: '15px', border: '1px solid #ddd', borderRadius: '10px', cursor: 'pointer', transition: '0.2s' },
    selectedOption: { padding: '15px', border: '2px solid #e91e63', background: '#fff0f5', borderRadius: '10px', fontWeight: 'bold' },
    footer: { marginTop: '35px', display: 'flex', justifyContent: 'space-between' },
    langBtn: { background: '#e91e63', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '8px', cursor: 'pointer' },
    submitBtn: { background: '#28a745', color: 'white', padding: '12px 30px', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' },
    navBtn: { background: '#007bff', color: 'white', padding: '12px 30px', border: 'none', borderRadius: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' },
    disabledBtn: { background: '#ccc', color: '#666', padding: '12px 30px', border: 'none', borderRadius: '10px', cursor: 'not-allowed' },
    resultCard: { textAlign: 'center', background: '#fff', padding: '50px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }
};

export default MockTest;