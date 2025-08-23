import React from 'react';

const Testimonials = () => {
    const testimonialsList = [
        { 
            name: "Maria S., mãe do Lucas (5 anos)", 
            text: "A Dra. Grazielle é excepcional no atendimento infantil! Meu filho tinha dificuldades de fala e através das intervenções especializadas dela, hoje ele se comunica muito melhor. O atendimento personalizado e o carinho com a família fazem toda a diferença.",
            type: "Atendimento Infantil"
        },
        { 
            name: "João P., 68 anos", 
            text: "Após um AVC, pensei que nunca mais falaria normalmente. A Dra. Grazielle me devolveu a confiança! O tratamento para adultos e idosos dela é fantástico. A laserterapia e os exercícios me ajudaram muito na recuperação.",
            type: "Adultos e Idosos"
        },
        { 
            name: "Ana C., mãe da Sofia (autismo)", 
            text: "O atendimento online foi uma revolução para nossa família! Minha filha autista consegue fazer terapia no conforto de casa, e a Dra. Grazielle é especialista em estimulação da comunicação no autismo. Recomendo muito!",
            type: "Teleatendimento"
        },
    ];

    return (
        <section id="depoimentos" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h3 className="text-3xl font-bold text-navy-800">O que os pacientes dizem</h3>
                    <p className="text-slate-600 mt-2">Histórias reais de transformação e sucesso.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonialsList.map((testimonial, index) => (
                        <div key={index} className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-emerald-500 hover:shadow-xl transition-shadow duration-300">
                            <div className="mb-4">
                                <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-medium">
                                    {testimonial.type}
                                </span>
                            </div>
                            <p className="text-slate-600 mb-6 italic leading-relaxed">"{testimonial.text}"</p>
                            <p className="font-bold text-navy-700 text-right">- {testimonial.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
