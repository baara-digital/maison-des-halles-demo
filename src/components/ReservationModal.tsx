import { useEffect, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Copy, Mail, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function getNextOpenDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  while (date.getDay() === 0 || date.getDay() === 1) {
    date.setDate(date.getDate() + 1);
  }
  return date.toISOString().split('T')[0];
}

export function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('2');
  const [date, setDate] = useState(getNextOpenDate);
  const [service, setService] = useState<'dejeuner' | 'diner'>('diner');
  const [time, setTime] = useState('20:00');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const isClosedDay = (dateStr: string) => {
    if (!dateStr) return false;
    const d = new Date(`${dateStr}T12:00:00`);
    const day = d.getDay();
    return day === 0 || day === 1;
  };

  const handleServiceChange = (nextService: 'dejeuner' | 'diner') => {
    setService(nextService);
    setTime(nextService === 'dejeuner' ? '12:30' : '20:00');
  };

  const formattedMessage = () => {
    const serviceLabel = service === 'dejeuner' ? 'Déjeuner' : 'Dîner';
    return [
      `Demande de réservation — ${RESTAURANT_INFO.name}`,
      `Nom : ${name}`,
      `Téléphone : ${phone}`,
      `E-mail : ${email}`,
      `Date : ${date} (${serviceLabel} à ${time})`,
      `Nombre de convives : ${guests}`,
      notes ? `Précisions : ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const mailtoHref = () => {
    const subject = encodeURIComponent(
      `Réservation table — ${name || 'Client'} · ${date} à ${time} (${guests} pers.)`
    );
    const body = encodeURIComponent(formattedMessage());
    return `mailto:${RESTAURANT_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError('Merci de renseigner votre nom, téléphone et adresse e-mail.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Veuillez saisir une adresse e-mail valide.');
      return;
    }
    if (isClosedDay(date)) {
      setError(
        'Le restaurant est fermé le lundi et le dimanche. Merci de choisir un jour du mardi au samedi.'
      );
      return;
    }

    setSubmitted(true);
    window.location.href = mailtoHref();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B0A09]/85 backdrop-blur-sm overflow-y-auto"
          onClick={resetAndClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="reservation-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl bg-[#141210] text-[#F5F0E8] border border-[#C9A25E]/35 p-6 sm:p-10 shadow-2xl my-auto"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Fermer la fenêtre de réservation"
              className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center text-[#F5F0E8]/70 hover:text-[#C9A25E] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="text-xs tracking-[0.22em] uppercase text-[#C9A25E] font-medium">
              19 Place des Halles · Tours
            </p>
            <h2
              id="reservation-modal-title"
              className="mt-2 font-serif text-2xl sm:text-3xl text-[#C9A25E]"
            >
              Réserver une Table
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#F5F0E8]/75">
              {RESTAURANT_INFO.hoursSummary} · {RESTAURANT_INFO.closedDays}
            </p>

            {submitted ? (
              <div className="mt-8 space-y-6">
                <div className="p-5 bg-[#0B0A09] border border-[#C9A25E]/35">
                  <div className="flex items-center gap-2.5 text-[#C9A25E] font-medium">
                    <Check className="w-5 h-5 text-[#C9A25E]" />
                    <span>Votre demande de réservation est prête</span>
                  </div>
                  <p className="mt-2 text-sm text-[#F5F0E8]/80 leading-relaxed">
                    Votre messagerie a été sollicitée vers{' '}
                    <span className="font-medium text-[#C9A25E]">{RESTAURANT_INFO.email}</span>.
                    Vous pouvez également copier les détails ci-dessous ou confirmer par téléphone.
                  </p>
                  <pre className="mt-4 p-3 bg-[#141210] text-xs text-[#F5F0E8]/85 whitespace-pre-wrap font-sans border border-[#F5F0E8]/10">
                    {formattedMessage()}
                  </pre>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref()}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#C9A25E] text-[#0B0A09] text-sm font-medium hover:bg-[#D6B476] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Renvoyer par e-mail</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#0B0A09] border border-[#F5F0E8]/20 text-sm text-[#F5F0E8] font-medium hover:border-[#C9A25E] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Copy className="w-4 h-4" />
                    <span>{copied ? 'Copié' : 'Copier le récapitulatif'}</span>
                  </button>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#C9A25E] hover:underline whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{RESTAURANT_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-xs font-medium text-[#F5F0E8]/80 mb-1.5"
                    >
                      Nom complet
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Camille Laurent"
                      className="w-full px-3.5 py-2.5 bg-[#0B0A09] border border-[#F5F0E8]/15 text-sm text-[#F5F0E8] placeholder:text-[#F5F0E8]/35 focus:outline-none focus:border-[#C9A25E]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-xs font-medium text-[#F5F0E8]/80 mb-1.5"
                    >
                      Téléphone
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+33 6 12 34 56 78"
                      className="w-full px-3.5 py-2.5 bg-[#0B0A09] border border-[#F5F0E8]/15 text-sm text-[#F5F0E8] placeholder:text-[#F5F0E8]/35 focus:outline-none focus:border-[#C9A25E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="res-email"
                      className="block text-xs font-medium text-[#F5F0E8]/80 mb-1.5"
                    >
                      E-mail
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="camille@exemple.fr"
                      className="w-full px-3.5 py-2.5 bg-[#0B0A09] border border-[#F5F0E8]/15 text-sm text-[#F5F0E8] placeholder:text-[#F5F0E8]/35 focus:outline-none focus:border-[#C9A25E]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-xs font-medium text-[#F5F0E8]/80 mb-1.5"
                    >
                      Convives
                    </label>
                    <select
                      id="res-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#0B0A09] border border-[#F5F0E8]/15 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C9A25E]"
                    >
                      {['1', '2', '3', '4', '5', '6', '7', '8', '9+'].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === '1' ? 'personne' : 'personnes'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-xs font-medium text-[#F5F0E8]/80 mb-1.5"
                    >
                      Date (Mar–Sam)
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#0B0A09] border border-[#F5F0E8]/15 text-sm text-[#F5F0E8] [color-scheme:dark] focus:outline-none focus:border-[#C9A25E]"
                    />
                  </div>
                  <div>
                    <span className="block text-xs font-medium text-[#F5F0E8]/80 mb-1.5">
                      Service
                    </span>
                    <div className="grid grid-cols-2 border border-[#F5F0E8]/15 bg-[#0B0A09]">
                      <button
                        type="button"
                        onClick={() => handleServiceChange('dejeuner')}
                        className={`py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                          service === 'dejeuner'
                            ? 'bg-[#C9A25E] text-[#0B0A09]'
                            : 'text-[#F5F0E8]/75 hover:text-[#F5F0E8]'
                        }`}
                      >
                        Midi
                      </button>
                      <button
                        type="button"
                        onClick={() => handleServiceChange('diner')}
                        className={`py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                          service === 'diner'
                            ? 'bg-[#C9A25E] text-[#0B0A09]'
                            : 'text-[#F5F0E8]/75 hover:text-[#F5F0E8]'
                        }`}
                      >
                        Soir
                      </button>
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-xs font-medium text-[#F5F0E8]/80 mb-1.5"
                    >
                      Horaire
                    </label>
                    <select
                      id="res-time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#0B0A09] border border-[#F5F0E8]/15 text-sm text-[#F5F0E8] tabular-nums focus:outline-none focus:border-[#C9A25E]"
                    >
                      {service === 'dejeuner' ? (
                        <>
                          <option value="12:00">12:00</option>
                          <option value="12:30">12:30</option>
                          <option value="13:00">13:00</option>
                          <option value="13:30">13:30</option>
                        </>
                      ) : (
                        <>
                          <option value="19:30">19:30</option>
                          <option value="20:00">20:00</option>
                          <option value="20:30">20:30</option>
                          <option value="21:00">21:00</option>
                          <option value="21:30">21:30</option>
                          <option value="22:00">22:00</option>
                          <option value="22:30">22:30 (Ven–Sam)</option>
                        </>
                      )}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-notes"
                    className="block text-xs font-medium text-[#F5F0E8]/80 mb-1.5"
                  >
                    Précisions (allergies, Côte de Bœuf à partager, occasion)
                  </label>
                  <textarea
                    id="res-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Table près de la verrière, allergie..."
                    className="w-full px-3.5 py-2.5 bg-[#0B0A09] border border-[#F5F0E8]/15 text-sm text-[#F5F0E8] placeholder:text-[#F5F0E8]/35 focus:outline-none focus:border-[#C9A25E]"
                  />
                </div>

                {error && (
                  <p className="text-xs text-[#E57373] font-medium" role="alert">
                    {error}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="px-7 py-3.5 bg-[#C9A25E] text-[#0B0A09] text-sm font-medium tracking-wide hover:bg-[#D6B476] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Envoyer vers lamdh_reservation@outlook.fr
                  </button>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="text-xs text-[#F5F0E8]/75 hover:text-[#C9A25E] transition-colors tabular-nums whitespace-nowrap"
                  >
                    Ou appeler le {RESTAURANT_INFO.phoneDisplay}
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
