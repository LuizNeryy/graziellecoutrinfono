import React from 'react';
import { WhatsAppIcon } from '../components/icons/WhatsAppIcon';

const Hero = () => {
    const numeroWhatsapp = "5531988419723"; // Número atualizado
    const mensagemWhatsapp = "Olá! Gostaria de agendar uma avaliação fonoaudiológica.";
    const linkWhatsapp = `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(mensagemWhatsapp)}`;

    return (
        <section className="bg-gradient-to-br from-slate-50 to-emerald-50 py-20">
            <div className="container mx-auto px-6 text-center">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-navy-800 mb-4 leading-tight">
                        Desenvolvendo a comunicação, transformando vidas.
                    </h2>
                    <p className="text-lg text-slate-600 mb-8">
                        Atendimento fonoaudiológico especializado e personalizado para todas as idades. Oferecemos terapia humanizada com tecnologia de ponta, incluindo atendimento presencial e online. Encontre o caminho para uma comunicação mais clara e confiante.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4 mb-8">
                        <span className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-navy-700 font-medium border border-slate-200">
                            👶 Atendimento Infantil
                        </span>
                        <span className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-navy-700 font-medium border border-slate-200">
                            👥 Adultos e Idosos
                        </span>
                        <span className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-navy-700 font-medium border border-slate-200">
                            💻 Teleatendimento
                        </span>
                        <span className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-navy-700 font-medium border border-slate-200">
                            ⚡ Laserterapia
                        </span>
                    </div>
                    <a 
                        href={linkWhatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-emerald-600 text-white font-bold py-4 px-8 rounded-full hover:bg-emerald-700 transition duration-300 transform hover:scale-105 inline-flex items-center shadow-xl"
                    >
                        <WhatsAppIcon />
                        Agende uma Avaliação pelo WhatsApp
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
