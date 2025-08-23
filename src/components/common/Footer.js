import React from 'react';
import { PhoneIcon } from '../icons/PhoneIcon';
import { InstagramIcon } from '../icons/InstagramIcon';

const Footer = () => {
    return (
        <footer className="bg-navy-900 text-white py-10 border-t border-navy-800">
            <div className="container mx-auto px-6 text-center">
                <h4 className="text-xl font-bold mb-2">Dra. Grazielle Coutrin</h4>
                <p className="text-slate-400 mb-4">Fonoaudióloga</p>
                <div className="flex justify-center items-center space-x-6 mb-6">
                    <div className="flex items-center text-slate-300 hover:text-emerald-400 transition-colors">
                        <PhoneIcon />
                        <span>(31) 98841-9723</span>
                    </div>
                    <div className="flex items-center text-slate-300">
                        <InstagramIcon />
                        <a 
                            href="https://www.instagram.com/graziellecoutrinfono/" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="hover:text-emerald-400 transition-colors"
                        >
                            @graziellecoutrinfono
                        </a>
                    </div>
                </div>
                <p className="text-slate-500 text-sm">
                    &copy; {new Date().getFullYear()} Dra. Grazielle Coutrin. Todos os direitos reservados.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
