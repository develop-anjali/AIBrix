
function Cards() {
    const items = [
        { heading: '🛡️ Plagiarism Checker', para: 'Scan content across billions of sources to ensure originality and academic integrity with precision reports.' },
        { heading: '✍️ Paraphrasing Tool', para: 'Rewrite content intelligently while preserving meaning, tone, and context using advanced AI models.' },
        { heading: '📚 Grammar Checker', para: 'Detect grammar, spelling, punctuation, and clarity issues with real-time AI-powered suggestions.' },
        { heading: '🧠 Summarizer', para: 'Transform lengthy articles, reports, or documents into concise, meaningful summaries instantly.' },
        { heading: '🌍 Translate', para: 'Translate content into multiple languages with contextual accuracy and natural readability.' },
        { heading: '📄 ATS Checker', para: 'Optimize resumes for Applicant Tracking Systems and boost your chances of landing interviews.' },
    ]
    return (
        <>
            <section className="features">
                <h2>Powerful AI Tools</h2>

                <div className="card-grid">
                    {items.map((element, index) => {
                        return (
                            <div key={index} className="card">
                                <a href="/plagiarism">
                                    <h3>{element.heading}</h3>
                                </a>
                                <p>{element.para}</p>
                            </div>
                        )
                    })}
                </div>
            </section>
        </>
    )
}

export default Cards 