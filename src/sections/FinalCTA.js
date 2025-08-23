import React from 'react';
import { WhatsAppIcon } from '../components/icons/WhatsAppIcon';

const FinalCTA = () => {
    const numeroWhatsapp = "5531988419723"; // Número atualizado
    const mensagemWhatsapp = "Olá! Gostaria de agendar uma avaliação fonoaudiológica.";
    const linkWhatsapp = `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(mensagemWhatsapp)}`;

    return (
        <section className="bg-gradient-to-br from-navy-700 to-emerald-700 text-white py-20">
            <div className="container mx-auto px-6 text-center">
                <h3 className="text-3xl font-bold mb-4">Pronto para dar o primeiro passo?</h3>
                <p className="text-slate-100 mb-8 max-w-2xl mx-auto">
                    Meu objetivo é oferecer terapia eficiente promovendo uma melhor qualidade de vida. Vamos conversar sobre como posso ajudar você ou sua família a alcançar uma comunicação mais clara e confiante.
                </p>
                <a 
                    href={linkWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 text-white font-bold py-4 px-8 rounded-full hover:bg-emerald-500 transition duration-300 transform hover:scale-105 inline-flex items-center shadow-xl border-2 border-emerald-400"
                >
                    <WhatsAppIcon />
                    Fale Comigo no WhatsApp
                </a>
            </div>
        </section>
    );
};

export default FinalCTA;
