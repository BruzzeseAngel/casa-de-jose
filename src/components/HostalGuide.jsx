import { useLanguage } from '../context/LanguageContext';
import { SocialLinks } from './Visit';

const guide = {
  es: {
    title: 'Nuestra historia',
    lead: 'Antes de recibir viajeros, esta era la casa de José.',
    story: 'Durante años, José abrió las puertas de su casa en San Pedro de Atacama a familiares y amigos. En 2016 cedió la casa y el terreno para que otros viajeros también pudieran quedarse aquí.',
    today: 'Hoy, cuando vuelves de una excursión, queremos que encuentres lo mismo que encontraban las visitas de José. Un lugar tranquilo para descansar y compartir las historias del día.',
    faq: 'Preguntas frecuentes', prompt: '¿Te quedó alguna duda?',
    items: [
      ['¿Cómo llego desde el aeropuerto de Calama?', 'Desde el aeropuerto El Loa (CJC) puedes contratar un traslado compartido o privado a San Pedro de Atacama. Antes de pagar, confirma si te dejan en Los Algarrobos 220 y qué ocurre si tu vuelo se retrasa.'],
      ['¿Qué excursiones recomiendan para una primera visita?', 'Para una primera tarde, te sugerimos el Valle de la Luna. Si quieres observar el cielo del desierto, consulta por un tour astronómico y pregunta por la fase lunar y las condiciones de visibilidad.'],
      ['¿Cómo elijo una agencia de turismo?', 'Busca agencias de San Pedro de Atacama en el registro de SERNATUR. Compara si el precio incluye entradas, transporte y guía en tu idioma. Si tienes dos opciones en mente, escríbenos por WhatsApp.'],
      ['¿El tour me recoge en el hostal?', 'Depende de la agencia. Confirma si pasan por Los Algarrobos 220 o si debes ir a un punto de encuentro. Pide la ubicación exacta y la hora de salida.'],
      ['¿Puedo solicitar estacionamiento?', 'Sí. Marca la opción de estacionamiento al cotizar. El hostal debe confirmar la disponibilidad para tus fechas.'],
      ['¿Qué hago si llego tarde?', 'Indica tu hora estimada de llegada en los comentarios de la solicitud. Si tu viaje se retrasa, escríbenos por WhatsApp para coordinar el ingreso.'],
      ['¿La cotización confirma mi reserva?', 'La cotización muestra el precio estimado. Envía la solicitud y espera la confirmación del hostal antes de dar por reservada tu habitación.']
    ]
  },
  en: {
    title: 'Our story', lead: 'Before welcoming travellers, this was José’s home.',
    story: 'For years, José welcomed friends and family into his home in San Pedro de Atacama. In 2016 he made the house and grounds available for travellers to stay here too.',
    today: 'When you return from an excursion, we hope you find what José’s guests always did. A quiet place to rest and share stories from the day.',
    faq: 'Frequently asked questions', prompt: 'Any other questions?',
    items: [
      ['How do I get here from Calama airport?', 'Book a shared or private transfer from El Loa airport (CJC) to San Pedro de Atacama. Check whether it drops you at Los Algarrobos 220 and what happens if your flight is delayed.'],
      ['What should I see on my first visit?', 'Try Valle de la Luna on your first afternoon. For a stargazing tour, ask about the moon phase and visibility.'],
      ['How do I choose a tour operator?', 'Look up San Pedro de Atacama agencies in the SERNATUR register. Compare entry fees, transport and guide languages. Message us on WhatsApp if you are deciding between two options.'],
      ['Will my tour pick me up here?', 'Ask your operator whether they collect you at Los Algarrobos 220 or use a meeting point. Confirm the exact location and departure time.'],
      ['Can I request parking?', 'Select parking when asking for a quote. The hostal will need to confirm availability for your dates.'],
      ['What if I arrive late?', 'Add your expected arrival time in the comments. If delayed, contact us on WhatsApp to arrange check-in.'],
      ['Does a quote confirm my booking?', 'A quote is an estimate. Submit your request and wait for confirmation from the hostal.']
    ]
  },
  pt: {
    title: 'Nossa história', lead: 'Antes de receber viajantes, esta era a casa de José.',
    story: 'Durante anos, José recebeu familiares e amigos em sua casa em San Pedro de Atacama. Em 2016, cedeu a casa e o terreno para que viajantes também pudessem se hospedar aqui.',
    today: 'Ao voltar de um passeio, queremos que você encontre o que as visitas de José sempre encontravam. Um lugar tranquilo para descansar e compartilhar as histórias do dia.',
    faq: 'Perguntas frequentes', prompt: 'Ficou com alguma dúvida?',
    items: [
      ['Como chegar do aeroporto de Calama?', 'Contrate um traslado compartilhado ou privado do aeroporto El Loa (CJC) até San Pedro de Atacama. Confirme se o desembarque é em Los Algarrobos 220 e o que acontece se o voo atrasar.'],
      ['Quais passeios vocês recomendam?', 'Para a primeira tarde, sugerimos o Valle de la Luna. Para um passeio astronômico, consulte a fase da lua e a visibilidade.'],
      ['Como escolher uma agência?', 'Busque agências de San Pedro de Atacama no cadastro do SERNATUR. Compare ingressos, transporte e idiomas do guia. Se estiver em dúvida, fale conosco pelo WhatsApp.'],
      ['O passeio inclui busca na pousada?', 'Confirme com a agência se a saída é de Los Algarrobos 220 ou de um ponto de encontro. Peça o local e o horário exatos.'],
      ['Posso solicitar estacionamento?', 'Selecione a opção ao solicitar a cotação. A disponibilidade precisa ser confirmada pela pousada.'],
      ['E se eu chegar tarde?', 'Informe a previsão de chegada nos comentários. Em caso de atraso, envie uma mensagem pelo WhatsApp para combinar a entrada.'],
      ['A cotação confirma minha reserva?', 'A cotação é uma estimativa. Envie a solicitação e aguarde a confirmação da pousada.']
    ]
  },
  de: {
    title: 'Unsere Geschichte', lead: 'Bevor hier Reisende zu Gast waren, war dies Josés Zuhause.',
    story: 'Jahrelang empfing José in seinem Haus in San Pedro de Atacama Familie und Freunde. 2016 stellte er Haus und Grundstück auch für die Unterbringung von Reisenden zur Verfügung.',
    today: 'Nach einem Ausflug sollst du hier dasselbe finden wie früher Josés Gäste. Einen ruhigen Ort zum Ausruhen und zum Austausch über den Tag.',
    faq: 'Häufige Fragen', prompt: 'Noch Fragen?',
    items: [
      ['Wie komme ich vom Flughafen Calama zum Hostal?', 'Buche einen Sammeltransfer oder Privattransfer vom Flughafen El Loa (CJC) nach San Pedro de Atacama. Frage nach dem Ausstieg in Los Algarrobos 220 und der Regelung bei Flugverspätung.'],
      ['Welche Ausflüge empfehlt ihr für den ersten Besuch?', 'Für den ersten Nachmittag empfehlen wir das Valle de la Luna. Frage vor einer Sternentour nach Mondphase und Sichtverhältnissen.'],
      ['Wie wähle ich einen Anbieter aus?', 'Suche Anbieter in San Pedro de Atacama im SERNATUR-Register. Vergleiche Eintritt, Transport und Sprache der Führung. Bei Fragen schreibe uns per WhatsApp.'],
      ['Werde ich am Hostal abgeholt?', 'Frage beim Anbieter nach, ob es eine Abholung in Los Algarrobos 220 oder einen Treffpunkt gibt. Lass dir Ort und Uhrzeit bestätigen.'],
      ['Kann ich einen Parkplatz anfragen?', 'Wähle die Option bei der Preisanfrage. Das Hostal muss die Verfügbarkeit bestätigen.'],
      ['Was mache ich bei später Anreise?', 'Gib die geplante Ankunftszeit im Kommentarfeld an. Bei Verspätung schreibe uns per WhatsApp, um die Ankunft abzustimmen.'],
      ['Ist das Angebot eine Buchungsbestätigung?', 'Das Angebot ist eine Preisschätzung. Sende die Anfrage ab und warte auf die Bestätigung des Hostals.']
    ]
  },
  fr: {
    title: 'Notre histoire', lead: 'Avant d’accueillir des voyageurs, cette maison était celle de José.',
    story: 'Pendant des années, José a reçu ses proches dans sa maison de San Pedro de Atacama. En 2016, il a mis la maison et son terrain à disposition pour y accueillir aussi des voyageurs.',
    today: 'Au retour d’une excursion, nous souhaitons que vous retrouviez ce que les invités de José appréciaient ici. Un lieu paisible pour se reposer et raconter sa journée.',
    faq: 'Questions fréquentes', prompt: 'Une autre question ?',
    items: [
      ['Comment venir depuis l’aéroport de Calama ?', 'Réservez une navette partagée ou privée depuis l’aéroport El Loa (CJC) vers San Pedro de Atacama. Vérifiez la dépose à Los Algarrobos 220 et les modalités en cas de retard du vol.'],
      ['Quelles excursions conseillez-vous pour une première visite ?', 'Pour le premier après-midi, découvrez le Valle de la Luna. Pour une soirée astronomique, renseignez-vous sur la phase lunaire et la visibilité.'],
      ['Comment choisir une agence ?', 'Cherchez les agences de San Pedro de Atacama dans le registre du SERNATUR. Comparez les entrées, le transport et la langue du guide. Écrivez-nous sur WhatsApp en cas de doute.'],
      ['L’agence vient-elle me chercher sur place ?', 'Demandez si le départ se fait à Los Algarrobos 220 ou à un point de rendez-vous. Faites confirmer le lieu et l’heure.'],
      ['Puis-je demander une place de parking ?', 'Cochez cette option lors du devis. L’établissement doit confirmer la disponibilité.'],
      ['Que faire si j’arrive tard ?', 'Indiquez votre heure d’arrivée dans les commentaires. En cas de retard, contactez-nous sur WhatsApp pour organiser votre arrivée.'],
      ['Le devis confirme-t-il la réservation ?', 'Le devis est une estimation. Envoyez votre demande et attendez la confirmation de l’établissement.']
    ]
  }
};

export function Story() {
  const { lang } = useLanguage();
  const copy = guide[lang];
  return <section className="story container section" aria-labelledby="story-title">
    <div className="story-seal"><img loading="lazy" src="/logo.webp" width="220" height="220" alt="" /></div>
    <div>
      <p className="overline">San Pedro de Atacama · 2016</p>
      <h2 id="story-title">{copy.title}</h2>
      <p className="story-lead">{copy.lead}</p>
      <p>{copy.story}</p>
      <p>{copy.today}</p>
    </div>
  </section>;
}

export function FAQ() {
  const { lang } = useLanguage();
  const copy = guide[lang];
  return <section className="faq container section" aria-labelledby="faq-title">
    <div>
      <p className="overline">La Casa de José</p>
      <h2 id="faq-title">{copy.faq}</h2>
      <p>{copy.prompt}</p>
      <SocialLinks />
    </div>
    <div>
      {copy.items.map(([question, answer], index) =>
        <details key={index}>
          <summary>{question}</summary>
          <p>{answer}</p>
          {index === 2 && <a href="https://serviciosturisticos.sernatur.cl/" target="_blank" rel="noopener noreferrer" className="text-link">SERNATUR ↗</a>}
        </details>)}
    </div>
  </section>;
}
