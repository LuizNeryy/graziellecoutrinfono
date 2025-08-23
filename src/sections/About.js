import React from 'react';
import grazielleFoto from '../assets/images/grazielleFono.jpg';

const About = () => {
    return (
        <section id="sobre" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="md:w-1/3">
                        <img 
                            src={grazielleFoto} 
                            alt="Dra. Grazielle Coutrin - Fonoaudióloga" 
                            className="rounded-full shadow-2xl mx-auto w-64 h-64 md:w-80 md:h-80 object-cover"
                        />
                    </div>
                    <div className="md:w-2/3 text-center md:text-left">
                        <h3 className="text-3xl font-bold text-navy-800 mb-4">Olá, sou a Dra. Grazielle Coutrin</h3>
                        <p className="text-slate-600 mb-4">
                            Fonoaudióloga graduada pela UFMG, com pós-graduação em Atendimento Educacional Especializado e Neurociência da Aprendizagem. Palestrante especializada em Estimulação da Comunicação no Autismo e Saúde Vocal.
                        </p>
                        <p className="text-slate-600 mb-6">
                            Como Laserterapeuta e mãe, ofereço terapia humanizada com tecnologia de ponta. Acolho pacientes e familiares, compreendendo suas necessidades para promover maior qualidade de vida através de atendimento personalizado para todas as idades.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-100">
                                <h5 className="font-semibold text-emerald-800 mb-2">🏠 Atendimento Online</h5>
                                <p className="text-sm text-emerald-700">Teleatendimento autorizado pelo CFFa com comodidade e qualidade.</p>
                            </div>
                            <div className="bg-navy-50 p-4 rounded-lg border border-navy-100">
                                <h5 className="font-semibold text-navy-800 mb-2">⚡ Tecnologia de Ponta</h5>
                                <p className="text-sm text-navy-700">Laserterapia e equipamentos modernos para melhores resultados.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
