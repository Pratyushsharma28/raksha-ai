import React, { useState } from 'react';
import {
  Users,
  Plus,
  Pencil,
  Trash2,
  Copy,
  Check,
  Send,
  Info,
} from 'lucide-react';
import type { Language, SosLogEntry, TrustedContact } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface FamilySosViewProps {
  language: Language;
  contacts: TrustedContact[];
  onSaveContacts: (next: TrustedContact[]) => void;
  sosLogs: SosLogEntry[];
  onLogSos: (entry: SosLogEntry) => void;
}

export const FamilySosView: React.FC<FamilySosViewProps> = ({
  language,
  contacts,
  onSaveContacts,
  sosLogs,
  onLogSos,
}) => {
  const t = TRANSLATIONS[language];

  const [editingId, setEditingId] = useState<string | null>(null);
  const [nameInput, setNameInput] = useState('');
  const [relInput, setRelInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [channelInput, setChannelInput] = useState<'WhatsApp' | 'SMS' | 'Call'>('WhatsApp');
  const [formError, setFormError] = useState<string | null>(null);

  const [selectedContactId, setSelectedContactId] = useState(contacts[0]?.id ?? '');
  const [incidentCategory, setIncidentCategory] = useState('Digital Arrest / Police Threat');
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sentBanner, setSentBanner] = useState(false);

  const selectedContact =
    contacts.find((c) => c.id === selectedContactId) ?? contacts[0] ?? null;

  const messagePreview = selectedContact
    ? language === 'hi'
      ? `आपातकालीन सुरक्षा सूचना (रक्षा AI डेमो पूर्वावलोकन): नमस्ते ${selectedContact.name}, मुझे एक संदिग्ध "${incidentCategory}" कॉल/संदेश से दबाव डाला जा रहा है।${notes.trim() ? ` विवरण: ${notes.trim()}.` : ''} मैंने कोई पैसा नहीं भेजा है—कृपया तुरंत मुझसे बात करें।`
      : `URGENT FAMILY CHECK-IN (Prepared via RAKSHA AI): Hi ${selectedContact.name}, I am receiving suspicious pressure regarding "${incidentCategory}".${notes.trim() ? ` Details: ${notes.trim()}.` : ''} I am pausing before taking any action—please call me right now so we can verify together.`
    : '';

  const resetForm = () => {
    setEditingId(null);
    setNameInput('');
    setRelInput('');
    setPhoneInput('');
    setChannelInput('WhatsApp');
    setFormError(null);
  };

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!nameInput.trim() || !phoneInput.trim()) {
      setFormError(
        language === 'hi'
          ? 'कृपया नाम और फोन नंबर दोनों दर्ज करें।'
          : 'Please enter both contact name and phone number.'
      );
      return;
    }

    if (editingId) {
      const updated = contacts.map((c) =>
        c.id === editingId
          ? {
              ...c,
              name: nameInput.trim(),
              relationship: relInput.trim() || 'Family',
              phone: phoneInput.trim(),
              preferredChannel: channelInput,
            }
          : c
      );
      onSaveContacts(updated);
    } else {
      const created: TrustedContact = {
        id: `tc_${Date.now()}`,
        name: nameInput.trim(),
        relationship: relInput.trim() || 'Family',
        phone: phoneInput.trim(),
        preferredChannel: channelInput,
      };
      onSaveContacts([...contacts, created]);
      setSelectedContactId(created.id);
    }
    resetForm();
  };

  const handleEdit = (contact: TrustedContact) => {
    setEditingId(contact.id);
    setNameInput(contact.name);
    setRelInput(contact.relationship);
    setPhoneInput(contact.phone);
    setChannelInput(contact.preferredChannel);
  };

  const handleDelete = (id: string) => {
    const next = contacts.filter((c) => c.id !== id);
    onSaveContacts(next);
    if (selectedContactId === id) {
      setSelectedContactId(next[0]?.id ?? '');
    }
    if (editingId === id) {
      resetForm();
    }
  };

  const handleCopyPreview = async () => {
    if (!messagePreview) return;
    try {
      await navigator.clipboard.writeText(messagePreview);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in some contexts
    }
  };

  const handleConfirmDemoSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedContact || !confirmed) return;
    onLogSos({
      id: `sos_${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      contactName: selectedContact.name,
      channel: selectedContact.preferredChannel,
      incidentCategory,
      messagePreview,
      isDemo: true,
    });
    setConfirmed(false);
    setSentBanner(true);
    setTimeout(() => setSentBanner(false), 6000);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#171717] flex items-center gap-2.5">
          <Users className="w-6 h-6 text-[#F15A38]" />
          <span>{t.familySos.title}</span>
        </h1>
        <p className="text-sm text-[#57534E] max-w-3xl">{t.familySos.subtitle}</p>
        <div className="rounded-xl border border-[#C2DC54] bg-[#D9F36A] p-3.5 text-xs sm:text-sm font-medium text-[#171717] flex items-start gap-2.5">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{t.familySos.demoNotice}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Trusted Contacts Management */}
        <section className="xl:col-span-5 cmd-card rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-[#171717]">
              {t.familySos.contactsTitle}
            </h2>
            <span className="text-xs font-mono text-[#737373]">
              {contacts.length} {language === 'hi' ? 'संपर्क' : 'saved'}
            </span>
          </div>

          {contacts.length === 0 ? (
            <p className="text-xs text-[#57534E] py-3">
              {language === 'hi'
                ? 'अभी कोई संपर्क नहीं जोड़ा गया है। नीचे से परिवार का संपर्क जोड़ें।'
                : 'No trusted contacts yet. Add a family member or friend below.'}
            </p>
          ) : (
            <div className="space-y-3">
              {contacts.map((c) => {
                const isSelected = selectedContact?.id === c.id;
                const initial = c.name.trim().charAt(0).toUpperCase() || 'F';
                return (
                  <div
                    key={c.id}
                    className={`rounded-xl border p-3.5 flex items-center justify-between gap-3 transition-colors ${
                      isSelected
                        ? 'bg-[#FFF4ED] border-[#F15A38]'
                        : 'bg-[#F7F5EF] border-[#E5E0D5]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedContactId(c.id)}
                      className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#171717] text-[#D9F36A] font-display font-bold text-sm flex items-center justify-center shrink-0">
                        {initial}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#171717] truncate">
                          {c.name}
                        </div>
                        <div className="text-xs text-[#57534E] flex flex-wrap items-center gap-1.5">
                          <span>{c.relationship}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{c.phone}</span>
                          <span aria-hidden="true">·</span>
                          <span>{c.preferredChannel}</span>
                        </div>
                      </div>
                    </button>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEdit(c)}
                        aria-label={`Edit ${c.name}`}
                        className="p-2 rounded-lg hover:bg-white text-[#57534E] hover:text-[#171717] cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(c.id)}
                        aria-label={`Remove ${c.name}`}
                        className="p-2 rounded-lg hover:bg-[#FEF2F2] text-[#57534E] hover:text-[#C62828] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Add / Edit Contact Form */}
          <form
            onSubmit={handleSaveContact}
            className="pt-4 border-t border-[#EFECE4] space-y-3"
          >
            <h3 className="text-xs font-bold text-[#171717]">
              {editingId ? t.familySos.editContact : t.familySos.addContact}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                placeholder={language === 'hi' ? 'नाम (जैसे राज शर्मा)' : 'Name (e.g. Priya Verma)'}
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="rounded-xl bg-[#F7F5EF] border border-[#E5E0D5] px-3 py-2.5 text-xs text-[#171717] focus:outline-none focus:border-[#F15A38]"
              />
              <input
                type="text"
                placeholder={language === 'hi' ? 'रिश्ता (जैसे बेटा, बहन)' : 'Relationship (e.g. Daughter)'}
                value={relInput}
                onChange={(e) => setRelInput(e.target.value)}
                className="rounded-xl bg-[#F7F5EF] border border-[#E5E0D5] px-3 py-2.5 text-xs text-[#171717] focus:outline-none focus:border-[#F15A38]"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="tel"
                placeholder={language === 'hi' ? 'फोन नंबर' : 'Phone number'}
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                className="rounded-xl bg-[#F7F5EF] border border-[#E5E0D5] px-3 py-2.5 text-xs text-[#171717] focus:outline-none focus:border-[#F15A38]"
              />
              <select
                value={channelInput}
                onChange={(e) =>
                  setChannelInput(e.target.value as 'WhatsApp' | 'SMS' | 'Call')
                }
                className="rounded-xl bg-[#F7F5EF] border border-[#E5E0D5] px-3 py-2.5 text-xs text-[#171717] focus:outline-none focus:border-[#F15A38]"
              >
                <option value="WhatsApp">WhatsApp</option>
                <option value="SMS">SMS</option>
                <option value="Call">Phone Call</option>
              </select>
            </div>
            {formError && <p className="text-xs text-[#C62828]">{formError}</p>}
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#171717] hover:bg-[#333333] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>
                  {editingId ? t.familySos.editContact : t.familySos.addContact}
                </span>
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="min-h-[42px] px-3 py-2 rounded-xl bg-[#EFECE4] text-xs font-semibold text-[#171717] cursor-pointer"
                >
                  {t.controls.clear}
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Compose & Confirm SOS Alert */}
        <section className="xl:col-span-7 space-y-5">
          <form
            onSubmit={handleConfirmDemoSend}
            className="cmd-card rounded-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[#171717]">
                {t.familySos.composeTitle}
              </h2>
              <span className="text-xs font-mono text-[#737373]">Demo Preview</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#171717]">
                  {t.familySos.selectContact}
                </label>
                <select
                  value={selectedContact?.id ?? ''}
                  onChange={(e) => setSelectedContactId(e.target.value)}
                  className="w-full rounded-xl bg-[#F7F5EF] border border-[#E5E0D5] px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#F15A38]"
                >
                  {contacts.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.preferredChannel})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#171717]">
                  {t.familySos.incidentCategory}
                </label>
                <select
                  value={incidentCategory}
                  onChange={(e) => setIncidentCategory(e.target.value)}
                  className="w-full rounded-xl bg-[#F7F5EF] border border-[#E5E0D5] px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#F15A38]"
                >
                  <option value="Digital Arrest / Police Threat">
                    Digital Arrest / Fake Police Call
                  </option>
                  <option value="Bank / KYC Suspension Threat">
                    Bank / KYC Suspension Threat
                  </option>
                  <option value="Urgent Money Demand">
                    Urgent Money / OTP Demand
                  </option>
                  <option value="Suspicious Link or App">
                    Suspicious Link / Screen Sharing Request
                  </option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#171717]">
                {t.familySos.additionalNotes}
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  language === 'hi'
                    ? 'उदाहरण: वे खुद को CBI अधिकारी बताकर वीडियो कॉल पर रख रहे हैं'
                    : 'e.g. Caller claiming to be CBI officer asking me to stay on video call'
                }
                className="w-full rounded-xl bg-[#F7F5EF] border border-[#E5E0D5] px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#F15A38]"
              />
            </div>

            {/* Message Preview */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#171717]">
                  {t.familySos.previewLabel}
                </span>
                <button
                  type="button"
                  onClick={handleCopyPreview}
                  disabled={!messagePreview}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F15A38] hover:underline cursor-pointer disabled:opacity-40"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#15803D]" />
                      <span className="text-[#15803D]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{language === 'hi' ? 'संदेश कॉपी करें' : 'Copy Text'}</span>
                    </>
                  )}
                </button>
              </div>
              <div className="rounded-xl bg-[#F7F5EF] border border-[#E5E0D5] p-4 text-sm text-[#171717] leading-relaxed">
                {messagePreview ||
                  (language === 'hi'
                    ? 'संदेश देखने के लिए पहले एक संपर्क जोड़ें।'
                    : 'Add at least one trusted contact to preview an SOS message.')}
              </div>
            </div>

            {/* Explicit Confirmation Checkbox */}
            <label className="flex items-start gap-2.5 text-xs text-[#57534E] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="mt-0.5 rounded border-[#C8C1B2] text-[#F15A38] focus:ring-[#F15A38]"
              />
              <span>{t.familySos.confirmCheckbox}</span>
            </label>

            {sentBanner && (
              <div className="rounded-xl border border-[#86EFAC] bg-[#F0FDF4] p-3 text-xs text-[#15803D] flex items-start gap-2 font-medium">
                <Check className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{t.familySos.sentSuccess}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={!selectedContact || !confirmed}
              className="w-full min-h-[48px] py-3 px-4 rounded-xl bg-[#C62828] hover:bg-[#A61B1B] disabled:opacity-45 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{t.familySos.sendDemoAlert}</span>
            </button>
          </form>

          {sosLogs.length > 0 && (
            <div className="cmd-card rounded-2xl p-5 space-y-3">
              <h3 className="font-display text-sm font-bold text-[#171717]">
                {t.familySos.historyTitle}
              </h3>
              <div className="divide-y divide-[#EFECE4]">
                {sosLogs.map((log) => (
                  <div key={log.id} className="py-3 space-y-1">
                    <div className="flex items-center justify-between text-xs text-[#737373]">
                      <span className="font-bold text-[#171717]">
                        {log.contactName} · {log.channel}
                      </span>
                      <span className="font-mono tabular-nums">
                        {log.timestamp} · Demo Log
                      </span>
                    </div>
                    <p className="text-xs text-[#57534E]">{log.messagePreview}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
