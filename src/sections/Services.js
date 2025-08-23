import React from 'react';

const Services = () => {
    const servicesList = [
        { 
            title: "Atendimento Personalizado", 
            description: "Terapia humanizada com tecnologia de ponta. Acolhimento dos pacientes e familiares.",
            highlight: true
        },
        { 
            title: "Atendimento Infantil", 
            description: "Dificuldades de fala, linguagem, leitura e escrita. Adequação da língua.",
            icon: "👶"
        },
        { 
            title: "Estimulação do Autismo", 
            description: "Comunicação verbal e alternativa (gestos, figuras, apontamentos).",
            icon: "🧩"
        },
        { 
            title: "Adequação do Tônus", 
            description: "Correção da língua em casos de interposição lingual e 'língua presa'.",
            icon: "👅"
        },
        { 
            title: "Adultos e Idosos", 
            description: "Reabilitação de fala, linguagem e deglutição. Tratamento pós-AVC.",
            icon: "👥"
        },
        { 
            title: "Vestibulopatias", 
            description: "Tratamento de labirintites e distúrbios do equilíbrio.",
            icon: "🌀"
        },
        { 
            title: "Atendimento Online", 
            description: "Teleatendimento via videochamada. Autorizado pelo CFFa.",
            icon: "💻"
        },
        { 
            title: "Laserterapia", 
            description: "Tecnologia de ponta para reabilitação e alívio da dor.",
            icon: "⚡"
        },
        { 
            title: "Disfagia", 
            description: "Avaliação e reabilitação de dificuldades de deglutição.",
            icon: "🥤"
        },
    ];

    return (
        <section id="servicos" className="py-20 bg-slate-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h3 className="text-3xl font-bold text-navy-800">Especialidades e Tratamentos</h3>
                    <p className="text-slate-600 mt-2">Atendimento completo com foco na sua necessidade específica e qualidade de vida.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {servicesList.map((service, index) => (
                        <div 
                            key={index} 
                            className={`p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border ${
                                service.highlight 
                                    ? 'bg-gradient-to-br from-emerald-600 to-navy-600 text-white border-emerald-200' 
                                    : 'bg-white border-slate-200 hover:border-emerald-300'
                            }`}
                        >
                            {service.icon && (
                                <div className="text-3xl mb-3 text-center">{service.icon}</div>
                            )}
                            <h4 className={`text-xl font-bold mb-3 text-center ${
                                service.highlight ? 'text-white' : 'text-navy-700'
                            }`}>
                                {service.title}
                            </h4>
                            <p className={`text-center leading-relaxed ${
                                service.highlight ? 'text-emerald-50' : 'text-slate-600'
                            }`}>
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
