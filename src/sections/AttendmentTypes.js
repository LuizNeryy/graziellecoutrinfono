import React from 'react';

const AttendmentTypes = () => {
    const attendmentTypes = [
        {
            title: "Atendimento Personalizado",
            subtitle: "Abordagem Humanizada",
            description: "Terapia eficiente promovendo melhor qualidade de vida. Acolhimento dos pacientes e familiares com tecnologia de ponta.",
            icon: "💝",
            color: "from-emerald-400 to-emerald-600"
        },
        {
            title: "Atendimento Infantil",
            subtitle: "Especializado para Crianças",
            description: "Intervenções para dificuldades de fala, linguagem, leitura e escrita. Adequação da língua e estimulação da comunicação no autismo.",
            icon: "🧒",
            color: "from-pink-400 to-pink-600"
        },
        {
            title: "Atendimento Adultos e Idosos",
            subtitle: "Reabilitação e Prevenção",
            description: "Prevenção e tratamento de alterações de fala, linguagem e deglutição. Reabilitação pós-AVC e tratamento de vestibulopatias.",
            icon: "👥",
            color: "from-purple-400 to-purple-600"
        },
        {
            title: "Atendimento Online",
            subtitle: "Teleatendimento Autorizado",
            description: "Atendimento via videochamada no conforto da sua casa. Autorizado pelo Conselho Federal de Fonoaudiologia.",
            icon: "💻",
            color: "from-blue-400 to-blue-600"
        }
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h3 className="text-3xl font-bold text-gray-800 mb-4">Modalidades de Atendimento</h3>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Oferecemos diferentes tipos de atendimento para atender às necessidades específicas de cada paciente e família.
                    </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {attendmentTypes.map((type, index) => (
                        <div 
                            key={index}
                            className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${type.color} opacity-90`}></div>
                            <div className="relative p-8 text-white">
                                <div className="text-4xl mb-4 text-center">{type.icon}</div>
                                <h4 className="text-2xl font-bold mb-2 text-center">{type.title}</h4>
                                <p className="text-lg font-medium mb-4 text-center opacity-90">{type.subtitle}</p>
                                <p className="text-sm leading-relaxed opacity-90">{type.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AttendmentTypes;
