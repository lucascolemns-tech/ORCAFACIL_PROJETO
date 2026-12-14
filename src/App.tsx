import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, Check, FilePlus2, FileText, MessageCircle, Plus, Printer, Search, Settings2, Sparkles, Trash2, Wallet, X } from 'lucide-react'
import './App.css'
import './Professional.css'

type Item = { id: string; description: string; quantity: number; price: number }
type Status = 'draft' | 'sent' | 'approved' | 'declined'
type Quote = { id: string; number: number; client: string; phone: string; service: string; notes: string; items: Item[]; validityDays: number; status: Status; updatedAt: string }
type Profile = { businessName: string; businessPhone: string; pixKey: string; paymentTerms: string }
const QUOTES_KEY = 'orcafacil.quotes.v2'
const PROFILE_KEY = 'orcafacil.profile.v1'
const defaultProfile: Profile = { businessName: 'Seu negócio', businessPhone: '', pixKey: '', paymentTerms: '50% na aprovação e 50% na conclusão' }
const money = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value || 0)
const makeQuote = (number: number): Quote => ({ id: crypto.randomUUID(), number, client: '', phone: '', service: '', notes: '', items: [{ id: crypto.randomUUID(), description: '', quantity: 1, price: 0 }], validityDays: 7, status: 'draft', updatedAt: new Date().toISOString() })
const statusLabel: Record<Status, string> = { draft: 'Rascunho', sent: 'Enviado', approved: 'Aprovado', declined: 'Recusado' }

function readQuotes(): Quote[] { try { const value = JSON.parse(localStorage.getItem(QUOTES_KEY) || '[]'); return Array.isArray(value) ? value : [] } catch { return [] } }
function App() {
  const [quotes, setQuotes] = useState<Quote[]>(readQuotes)
  const [profile, setProfile] = useState<Profile>(() => { try { return { ...defaultProfile, ...JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}') } } catch { return defaultProfile } })
  const [draft, setDraft] = useState<Quote>(() => makeQuote(1))
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const [search, setSearch] = useState('')
  const subtotal = useMemo(() => draft.items.reduce((sum, item) => sum + item.quantity * item.price, 0), [draft.items])
  const nextNumber = Math.max(0, ...quotes.map(quote => quote.number || 0)) + 1
  const filtered = quotes.filter(quote => `${quote.client} ${quote.service} ${quote.number}`.toLowerCase().includes(search.toLowerCase()))

  useEffect(() => { localStorage.setItem(QUOTES_KEY, JSON.stringify(quotes)) }, [quotes])
  useEffect(() => { localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)) }, [profile])

  function patchDraft<K extends keyof Quote>(field: K, value: Quote[K]) { setDraft(current => ({ ...current, [field]: value, updatedAt: new Date().toISOString() })) }
  function updateItem(id: string, field: 'description' | 'quantity' | 'price', raw: string) {
    setDraft(current => ({ ...current, items: current.items.map(item => item.id !== id ? item : { ...item, [field]: field === 'description' ? raw : Math.max(field === 'quantity' ? 1 : 0, Number(raw) || 0) }) }))
  }
  function saveQuote(quiet = false) {
    if (!draft.client.trim() || !draft.service.trim() || !draft.items.some(item => item.description.trim() && item.price > 0)) {
      setNotice('Informe cliente, serviço e ao menos um item com valor.'); return false
    }
    const saved = { ...draft, updatedAt: new Date().toISOString() }
    setQuotes(current => [saved, ...current.filter(quote => quote.id !== saved.id)].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)))
    if (!quiet) setNotice(`Orçamento #${draft.number.toString().padStart(4, '0')} salvo.`)
    return true
  }
  function newQuote() { setDraft(makeQuote(nextNumber)); setNotice('Novo orçamento iniciado.') }
  function loadQuote(quote: Quote) { setDraft(structuredClone(quote)); setNotice(`Orçamento #${quote.number.toString().padStart(4, '0')} carregado.`); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  function updateStatus(status: Status) { const updated = { ...draft, status, updatedAt: new Date().toISOString() }; setDraft(updated); if (quotes.some(quote => quote.id === draft.id)) setQuotes(current => current.map(quote => quote.id === draft.id ? updated : quote)); setNotice(`Status alterado para “${statusLabel[status]}”.`) }
  function removeQuote(id: string) { const quote = quotes.find(entry => entry.id === id); if (!quote || !window.confirm(`Excluir o orçamento #${quote.number.toString().padStart(4, '0')}?`)) return; setQuotes(current => current.filter(entry => entry.id !== id)); if (draft.id === id) setDraft(makeQuote(nextNumber)); setNotice('Orçamento excluído.') }
  function loadExample() { setDraft({ ...makeQuote(nextNumber), client: 'Marina Costa', phone: '11987654321', service: 'Instalação de ar-condicionado', validityDays: 10, notes: 'Agendamento combinado após a aprovação. Equipamento fornecido pela cliente.', items: [{ id: crypto.randomUUID(), description: 'Instalação e configuração', quantity: 1, price: 420 }, { id: crypto.randomUUID(), description: 'Materiais e acabamento', quantity: 1, price: 185 }] }); setNotice('Exemplo carregado. Edite os campos para criar seu orçamento.') }
  function sendWhatsApp() {
    const digits = draft.phone.replace(/\D/g, '').replace(/^55/, '')
    if (digits.length < 10 || digits.length > 11) { setNotice('Informe um WhatsApp com DDD para preparar a mensagem.'); return }
    if (!saveQuote(true)) return
    const lines = draft.items.filter(item => item.description.trim()).map(item => `• ${item.description} — ${item.quantity} × ${money(item.price)} = ${money(item.quantity * item.price)}`)
    const message = `Olá, ${draft.client}! Segue o orçamento #${draft.number.toString().padStart(4, '0')} para ${draft.service}:\n\n${lines.join('\n')}\n\nTotal: ${money(subtotal)}\nVálido por ${draft.validityDays} dias.${profile.paymentTerms ? `\nPagamento: ${profile.paymentTerms}.` : ''}${profile.pixKey ? `\nPix: ${profile.pixKey}` : ''}${draft.notes ? `\n\nObservações: ${draft.notes}` : ''}${profile.businessName ? `\n\n${profile.businessName}` : ''}`
    window.open(`https://wa.me/55${digits}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    setNotice('Mensagem preparada no WhatsApp. Confira e toque em enviar por lá.')
  }
  function setStatusFromSelect(status: Status) { updateStatus(status) }

  return <main className="app-shell">
    <header className="topbar"><a className="brand" href="#inicio"><span className="brand-mark"><BriefcaseBusiness size={17} /></span><span>orçafácil</span></a><div className="top-actions"><span className="top-note">Propostas claras. Mais serviços fechados.</span><button className="settings-button" onClick={() => setSettingsOpen(true)}><Settings2 size={16} /> Meu negócio</button></div></header>
    <section className="intro" id="inicio"><div><span className="eyebrow"><Sparkles size={13} /> SEU ESTÚDIO DE ORÇAMENTOS</span><h1>Seu próximo trabalho<br /><em>começa por aqui.</em></h1><p>Crie propostas claras, envie ao cliente e acompanhe cada oportunidade.</p><button className="example-link" onClick={loadExample}>Ver exemplo preenchido <ArrowUpRight size={14} /></button></div><div className="intro-stamp"><span>✳</span><small>feito para<br />bons negócios</small></div></section>
    {notice && <div className="notice" role="status"><Check size={15} /><span>{notice}</span><button onClick={() => setNotice('')} aria-label="Fechar aviso"><X size={15} /></button></div>}
    <div className="workspace">
      <section className="form-card">
        <div className="form-header"><div><span className="eyebrow">ORÇAMENTO #{draft.number.toString().padStart(4, '0')}</span><h2>Monte sua proposta</h2></div><div className="draft-status"><span className={`status-dot ${draft.status}`} />{statusLabel[draft.status]}</div></div>
        <div className="section-heading"><div><span className="step">01</span><h3>Dados do cliente</h3></div><span className="optional">Campos com * são obrigatórios</span></div>
        <div className="field-grid"><label>Nome do cliente *<input value={draft.client} onChange={e => patchDraft('client', e.target.value)} placeholder="Ex.: Marina Costa" autoComplete="name" /></label><label>WhatsApp com DDD<input value={draft.phone} onChange={e => patchDraft('phone', e.target.value)} placeholder="(11) 99999-9999" inputMode="tel" autoComplete="tel" /></label></div>
        <label>Serviço *<input value={draft.service} onChange={e => patchDraft('service', e.target.value)} placeholder="Ex.: Instalação de ar-condicionado" /></label>
        <div className="section-heading items-heading"><div><span className="step">02</span><h3>Serviços e materiais</h3></div><span className="optional">Valores em reais</span></div>
        <div className="item-labels"><span>DESCRIÇÃO</span><span>QTD.</span><span>VALOR UNIT.</span><span /></div>
        <div className="items-list">{draft.items.map(item => <div className="item-row" key={item.id}><input aria-label="Descrição do item" value={item.description} onChange={e => updateItem(item.id, 'description', e.target.value)} placeholder="Ex.: Mão de obra" /><input aria-label="Quantidade" type="number" min="1" value={item.quantity} onChange={e => updateItem(item.id, 'quantity', e.target.value)} /><div className="price-input"><span>R$</span><input aria-label="Valor unitário" type="number" min="0" step="0.01" value={item.price || ''} onChange={e => updateItem(item.id, 'price', e.target.value)} placeholder="0,00" /></div><button className="remove" aria-label="Remover item" onClick={() => setDraft(current => ({ ...current, items: current.items.length > 1 ? current.items.filter(line => line.id !== item.id) : [{ ...item, description: '', price: 0, quantity: 1 }] }))}><Trash2 size={15} /></button></div>)}</div>
        <button className="add-item" onClick={() => setDraft(current => ({ ...current, items: [...current.items, { id: crypto.randomUUID(), description: '', quantity: 1, price: 0 }] }))}><Plus size={14} /> Adicionar item</button>
        <div className="note-box"><FileText size={15} /><label>Observações<textarea value={draft.notes} onChange={e => patchDraft('notes', e.target.value)} placeholder="Prazo, condições ou detalhes adicionais..." rows={2} /></label></div>
        <div className="form-actions"><button className="save-action" onClick={() => saveQuote()}><Check size={15} /> Salvar orçamento</button><button className="new-action" onClick={newQuote}><FilePlus2 size={15} /> Novo</button></div>
      </section>
      <aside className="preview-card"><div className="preview-top"><span className="preview-label">PRÉVIA DO CLIENTE</span><span className={`status-pill ${draft.status}`}>{statusLabel[draft.status]}</span></div><div className="quote-preview"><div className="quote-brand"><span className="brand-mark"><BriefcaseBusiness size={14} /></span><span>{profile.businessName || 'Seu negócio'}</span></div>{profile.businessPhone && <div className="business-contact">{profile.businessPhone}</div>}<p className="quote-kicker">ORÇAMENTO #{draft.number.toString().padStart(4, '0')}</p><h3>{draft.service || 'Nome do serviço'}</h3><p className="quote-client">Para: <strong>{draft.client || 'Nome do cliente'}</strong></p><div className="quote-lines">{draft.items.filter(item => item.description).map(item => <div className="quote-line" key={item.id}><span>{item.description}<small>{item.quantity} × {money(item.price)}</small></span><strong>{money(item.quantity * item.price)}</strong></div>)}{!draft.items.some(item => item.description) && <p className="empty-preview">Os itens aparecem aqui quando adicionados.</p>}</div><div className="quote-total"><span>Total do orçamento</span><strong>{money(subtotal)}</strong></div><div className="quote-meta"><span><CalendarDays size={12} /> Válido por {draft.validityDays} dias</span>{profile.paymentTerms && <span><Wallet size={12} /> {profile.paymentTerms}</span>}{profile.pixKey && <span>Pix: {profile.pixKey}</span>}</div>{draft.notes && <p className="quote-notes">{draft.notes}</p>}<p className="validity">Obrigado pela oportunidade. Será um prazer atender você.</p></div><div className="validity-control"><label htmlFor="validity">Validade</label><select id="validity" value={draft.validityDays} onChange={e => patchDraft('validityDays', Number(e.target.value))}><option value={3}>3 dias</option><option value={5}>5 dias</option><option value={7}>7 dias</option><option value={10}>10 dias</option><option value={15}>15 dias</option><option value={30}>30 dias</option></select><label htmlFor="quote-status">Status</label><select id="quote-status" value={draft.status} onChange={e => setStatusFromSelect(e.target.value as Status)}><option value="draft">Rascunho</option><option value="sent">Enviado</option><option value="approved">Aprovado</option><option value="declined">Recusado</option></select></div><button className="primary-action" onClick={sendWhatsApp}><MessageCircle size={16} /> Enviar pelo WhatsApp <ArrowUpRight size={14} /></button><button className="secondary-action" onClick={() => window.print()}><Printer size={15} /> Imprimir ou salvar em PDF</button><p className="privacy-note">Orçamentos guardados neste navegador.</p></aside>
    </div>
    <section className="saved-section"><div className="saved-heading"><div><span className="eyebrow">ACOMPANHAMENTO</span><h2>Seus orçamentos <span>{quotes.length}</span></h2></div><div className="search-box"><Search size={14} /><input aria-label="Buscar orçamento" value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar orçamento" /></div></div>{filtered.length ? <div className="saved-list">{filtered.slice(0, 8).map(quote => <article className="saved-row" key={quote.id}><div className="saved-icon"><FileText size={16} /></div><div className="saved-info"><strong>{quote.client} <small>#{quote.number.toString().padStart(4, '0')}</small></strong><span>{quote.service} · {new Date(quote.updatedAt).toLocaleDateString('pt-BR')}</span></div><span className={`status-pill ${quote.status}`}>{statusLabel[quote.status]}</span><strong className="saved-total">{money(quote.items.reduce((sum, item) => sum + item.quantity * item.price, 0))}</strong><button onClick={() => loadQuote(quote)}>Abrir</button><button className="delete-saved" onClick={() => removeQuote(quote.id)} aria-label={`Excluir orçamento de ${quote.client}`}><Trash2 size={14} /></button></article>)}</div> : <div className="saved-empty"><FileText size={20} /><span>{quotes.length ? 'Nenhum orçamento encontrado.' : 'Seus orçamentos salvos aparecerão aqui.'}</span>{!quotes.length && <button onClick={loadExample}>Começar com um exemplo</button>}</div>}</section>
    <footer><span>{profile.businessName || 'OrçaFácil'}</span><span>Organize seu trabalho com clareza.</span></footer>
    {settingsOpen && <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setSettingsOpen(false) }}><section className="settings-modal" role="dialog" aria-modal="true" aria-labelledby="settings-title"><div className="modal-heading"><div><span className="eyebrow">IDENTIDADE DO PRESTADOR</span><h2 id="settings-title">Meu negócio</h2></div><button onClick={() => setSettingsOpen(false)} aria-label="Fechar"><X size={18} /></button></div><p>Esses dados aparecem na proposta e na mensagem enviada ao cliente.</p><label>Nome do negócio<input value={profile.businessName} onChange={e => setProfile(current => ({ ...current, businessName: e.target.value }))} placeholder="Ex.: Lucas Instalações" /></label><label>Telefone de contato<input value={profile.businessPhone} onChange={e => setProfile(current => ({ ...current, businessPhone: e.target.value }))} placeholder="(11) 99999-9999" /></label><label>Chave Pix (opcional)<input value={profile.pixKey} onChange={e => setProfile(current => ({ ...current, pixKey: e.target.value }))} placeholder="CPF, e-mail ou chave aleatória" /></label><label>Condição de pagamento<textarea value={profile.paymentTerms} onChange={e => setProfile(current => ({ ...current, paymentTerms: e.target.value }))} rows={2} /></label><button className="save-action modal-save" onClick={() => { setSettingsOpen(false); setNotice('Dados do negócio salvos neste navegador.') }}><Check size={15} /> Salvar dados do negócio</button></section></div>}
  </main>
}

export default App
