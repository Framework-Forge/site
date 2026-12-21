import { useRef, useState } from 'react';
import { useI18n } from '../i18n';
import { Arrow, DiscordIcon } from './ForgeNav';
import flame from '../assets/forge_legacy_logo.png';
import forgieNeon from '../assets/forgie-neon.png';
import forgieNatal from '../assets/forgie-natal.png';

const forgie = new Date().getMonth() === 11 ? forgieNatal : forgieNeon;

const invite = 'https://discord.gg/BWAMM4u2uV';
const channels = ['comece-aqui', 'instalar-forge', 'support-chat', 'create-ticket'];
const messages = {
  'pt-BR': {
    label:'Comunidade', title:'A Forge no', lead:'Troque ideias com outros desenvolvedores, tire dúvidas sobre o FiveM e compartilhe o que você está criando.',
    join:'Entrar no Discord', demo:'Simulação', note:'Explore os canais. Nada será enviado ao Discord.',
    welcome:'Boas-vindas à Forge! Por onde quer começar?', install:'Instalar a Forge', help:'Pedir ajuda', docs:'Ver scripts',
    guide:'Abra o Hub e escolha a edição para o seu PC ou para gerenciar várias cidades em VPS.',
    open:'Abrir Hub', problem:'Em qual parte do projeto você precisa de ajuda?', ui:'Interfaces', ticket:'Simular abertura de ticket',
    form:'Qual é o assunto do ticket?', submitted:'Ticket simulado', reset:'Recomeçar', me:'Você', channels:'Canais',
    next:'No Discord, descreva o que tentou, o que esperava e o erro que apareceu. Remova senhas e tokens dos prints.',
    preview:'Prévia interativa', replay:'Reiniciar simulação', tips:['Consulte os requisitos antes de configurar o servidor.','Veja os exemplos de componentes no UI Kit.','Confira as dependências na documentação do script.'],
  },
  en: {
    label:'Community', title:'Forge on', lead:'Meet other developers, get help with FiveM and share what you’re building.',
    join:'Join Discord',demo:'Simulation',note:'Explore the channels. Nothing is sent to Discord.',
    welcome:'Welcome to Forge! Where would you like to start?',install:'Install Forge',help:'Get help',docs:'View scripts',
    guide:'Open Hub and choose an edition for your PC or for multiple servers on VPS hosts.',open:'Open Hub',
    problem:'What do you need help with?',ui:'Interfaces',ticket:'Simulate a support ticket',form:'What is your ticket about?',submitted:'Simulated ticket',reset:'Start over',me:'You',channels:'Channels',
    next:'On Discord, describe what you tried, what you expected and the error you saw. Remove passwords and tokens from screenshots.',
    preview:'Interactive preview',replay:'Restart simulation',tips:['Check the requirements before setting up your server.','See component examples in the UI Kit.','Check the dependencies in the script documentation.'],
  },
  es: {
    label:'Comunidad',title:'Forge en',lead:'Conoce a otros desarrolladores, resuelve dudas sobre FiveM y comparte lo que estás creando.',
    join:'Entrar en Discord',demo:'Simulación',note:'Explora los canales. No se enviará nada a Discord.',
    welcome:'¡Te damos la bienvenida a Forge! ¿Por dónde quieres empezar?',install:'Instalar Forge',help:'Pedir ayuda',docs:'Ver scripts',
    guide:'Abre Hub y elige la edición para tu PC o para varios servidores en VPS.',open:'Abrir Hub',
    problem:'¿En qué necesitas ayuda?',ui:'Interfaces',ticket:'Simular un ticket',form:'¿Cuál es el tema del ticket?',submitted:'Ticket simulado',reset:'Reiniciar',me:'Tú',channels:'Canales',
    next:'En Discord, explica qué probaste, qué esperabas y qué error apareció. Elimina contraseñas y tokens de las capturas.',
    preview:'Vista interactiva',replay:'Reiniciar simulación',tips:['Revisa los requisitos antes de configurar el servidor.','Consulta los componentes del UI Kit.','Revisa las dependencias en la documentación del script.'],
  },
  fr: {
    label:'Communauté',title:'Forge sur',lead:'Échangez avec les développeurs, posez vos questions sur FiveM et partagez vos créations.',
    join:'Rejoindre Discord',demo:'Simulation',note:'Explorez les salons. Rien ne sera envoyé sur Discord.',
    welcome:'Bienvenue sur Forge ! Par où commencer ?',install:'Installer Forge',help:'Demander de l’aide',docs:'Voir les scripts',
    guide:'Ouvrez Hub et choisissez une édition pour votre PC ou pour plusieurs serveurs sur VPS.',open:'Ouvrir Hub',
    problem:'Sur quel sujet avez-vous besoin d’aide ?',ui:'Interfaces',ticket:'Simuler un ticket',form:'Quel est le sujet du ticket ?',submitted:'Ticket simulé',reset:'Recommencer',me:'Vous',channels:'Salons',
    next:'Sur Discord, précisez vos essais, le résultat attendu et l’erreur. Retirez les mots de passe et les jetons de vos captures.',
    preview:'Aperçu interactif',replay:'Relancer la simulation',tips:['Vérifiez les prérequis avant de configurer le serveur.','Découvrez les exemples du UI Kit.','Consultez les dépendances dans la documentation du script.'],
  },
};

const drafts = {
  'pt-BR':['Rascunho local','O que tentei','O que esperava','O que aconteceu','Copiar rascunho','Copiado!','Selecione o texto e copie manualmente.'],
  en:['Local draft','What I tried','Expected result','What happened','Copy draft','Copied!','Select the text and copy it manually.'],
  es:['Borrador local','Qué probé','Qué esperaba','Qué pasó','Copiar borrador','¡Copiado!','Selecciona el texto y cópialo manualmente.'],
  fr:['Brouillon local','Mes essais','Résultat attendu','Résultat obtenu','Copier le brouillon','Copié !','Sélectionnez le texte et copiez-le manuellement.'],
};

function TicketDraft({subject, locale}) {
  const [title, attempt, expected, result, copy, ok, failed] = drafts[locale];
  const input=useRef(null);
  const [feedback,setFeedback]=useState('');
  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(input.current.value);
      setFeedback(ok);
    } catch {
      input.current.select();
      setFeedback(failed);
    }
  }
  return <div className="fg-draft">
    <label>{title}
      <textarea ref={input} rows="5" maxLength="1800" autoComplete="off" spellCheck="false"
        defaultValue={`[Forge] ${subject}\n\n${attempt} — \n${expected} — \n${result} — `} onChange={()=>setFeedback('')} />
    </label>
    <button onClick={copyDraft}>
      <svg width="15" height="15" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H3v13h2"/></svg>
      {copy}
    </button>
    <span role="status">{feedback}</span>
  </div>;
}

function Post({name, mine, children}) {
  return <div className="fg-post">
    {mine ? <span className="fg-local" aria-hidden="true">&lt;/&gt;</span> : <span className="fg-avatar"><img src={forgie} alt="" loading="lazy" decoding="async"/></span>}
    <div><strong>{name}</strong>{!mine && <small>BOT</small>}<p>{children}</p></div>
  </div>;
}

export default function ForgeCommunity({onKit,onScripts,onLegacy}) {
  const {locale}=useI18n();
  const m=messages[locale];
  const [channel,setChannel]=useState(0);
  const [topic,setTopic]=useState(null);
  const [reactions,setReactions]=useState([]);
  const thread=useRef(null);
  const choices=['Forge Legacy',m.ui,'Scripts'];
  function showReply() {
    requestAnimationFrame(()=>{
      const target=thread.current;
      if (!target) return;
      target.focus({preventScroll:true});
      const rect=target.getBoundingClientRect();
      if (rect.bottom>window.innerHeight || rect.top<85) target.scrollIntoView({block:'start'});
    });
  }
  function select(n) {
    setTopic(null);
    setChannel(n);
    showReply();
  }
  const prompt=[m.welcome,m.guide,m.problem,m.form][channel];
  return <section id="discord" className="fg-community" aria-labelledby="forge-community-heading">
    <div className="fg-invite">
      <div className="docs-eyebrow"><span className="docs-eyebrow-dot"/>{m.label}</div>
      <h2 id="forge-community-heading">{m.title} <span>Discord.</span></h2>
      <p>{m.lead}</p>
      <a href={invite} target="_blank" rel="noopener noreferrer" className="docs-primary-button"><DiscordIcon/>{m.join}<Arrow out/></a>
    </div>
    <div className="fg-chat" role="group" aria-label={m.preview}>
      <div className="fg-window">
        <div className="fg-server"><img src={flame} alt=""/>Forge Project</div>
        <div className="fg-chat-top"><span>#</span>{channels[channel]}<small>{m.demo}</small>
          <button type="button" aria-label={m.replay} title={m.replay} onClick={()=>{setReactions([]);select(0)}}>
            <svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" aria-hidden="true"><path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/></svg>
          </button>
        </div>
        <div className="fg-channel-list" role="group" aria-label={m.channels}>
          <strong>{m.channels}</strong>
          {channels.map((name,i)=><button type="button" key={name} aria-pressed={channel===i} onClick={()=>select(i)}><span>#</span>{name}</button>)}
        </div>
        <div className="fg-thread">
          <div className="fg-banner" aria-hidden="true"><div>FORGE<small>PROJECT</small></div><img src={forgie} alt="" loading="lazy" decoding="async"/></div>
          <div className="fg-dialog" key={channel} tabIndex={-1} ref={thread} role="group" aria-label={channels[channel]}>
            <div aria-live="polite" aria-atomic="true">
              <Post name="Forgie">{prompt}</Post>
              {topic!==null && <div key={topic} className="fg-response">
                <Post mine name={m.me}>{choices[topic]}</Post>
                <Post name="Forgie">{channel===3?<><b>{m.submitted} · {choices[topic]}</b><br/>{m.next}</>:m.tips[topic]}</Post>
              </div>}
            </div>
            {channel===0 && <div className="fg-react">
              {['🔥','👋','🧡'].map(emoji=><button key={emoji} aria-pressed={reactions.includes(emoji)}
                onClick={()=>setReactions(selected=>selected.includes(emoji)?selected.filter(x=>x!==emoji):[...selected,emoji])}>{emoji}</button>)}
            </div>}
            {channel===3 && topic!==null && <TicketDraft key={locale} locale={locale} subject={choices[topic]} />}
            <div className="fg-options">
              {channel===0 && <><button onClick={()=>select(1)}>{m.install}</button><button onClick={()=>select(2)}>{m.help}</button></>}
              {channel===1 && <><a href="#hub">{m.open} <Arrow/></a><button onClick={()=>select(2)}>{m.help}</button></>}
              {channel>=2 && topic===null && choices.map((name,i)=><button key={i} onClick={()=>{setTopic(i);showReply()}}>{name}</button>)}
              {channel===2 && topic!==null && <>
                <button onClick={[onLegacy,onKit,onScripts][topic]}>{['Forge Legacy','UI Kit',m.docs][topic]} <Arrow/></button>
                <button onClick={()=>{setChannel(3);showReply()}}>{m.ticket}</button>
              </>}
              {channel===3 && topic!==null && <button onClick={()=>select(0)}>{m.reset}</button>}
            </div>
          </div>
        </div>
      </div>
      <p className="fg-note"><DiscordIcon/>{m.note}</p>
    </div>
  </section>;
}
