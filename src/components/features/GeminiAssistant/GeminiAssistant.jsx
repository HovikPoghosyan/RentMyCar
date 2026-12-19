import React, { useEffect, useId, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUp, faComments, faPaperPlane, faSpinner, faXmark } from '@fortawesome/free-solid-svg-icons';

import { askCarAssistant, isFirebaseConfigured } from 'services/firebaseAi';

import styles from './GeminiAssistant.module.scss';

const SUGGESTIONS = [
   'Find a family car for 5 people',
   'Show me an automatic car',
   'Show my favorite cars',
   'How do I list my car?',
];

const createMessage = ( role, text ) => ({
   id: `${ role }-${ Date.now() }-${ Math.random().toString( 36 ).slice( 2, 7 ) }`,
   role,
   text,
});

const renderMessage = ( text, onCarLinkClick ) => {
   const markdownLink = /\[([^\]]+)\]\(\/carslist\?car=([^)]+)\)/g;
   const parts = [];
   let lastIndex = 0;
   let match;

   while (( match = markdownLink.exec( text ) ) !== null ) {
      if ( match.index > lastIndex ) parts.push( text.slice( lastIndex, match.index ) );
      parts.push(
         <Link key = { `${ match[ 2 ] }-${ match.index }` } to = { `/carslist?car=${ encodeURIComponent( match[ 2 ] ) }` } onClick = { onCarLinkClick }>
            { match[ 1 ] }
         </Link>
      );
      lastIndex = markdownLink.lastIndex;
   }

   if ( lastIndex < text.length ) parts.push( text.slice( lastIndex ) );
   return parts.length ? parts : text;
};

const getFavoriteCarsAnswer = ( cars ) => {
   const favoriteCars = cars.filter( car => car.isFavorite );
   if ( !favoriteCars.length ) return 'You have no saved cars yet. Use the heart on any car card to add it to your favorites.';

   const links = favoriteCars.map( car => {
      const modelName = [ car.model?.mark?.name, car.model?.name ].filter( Boolean ).join( ' ' ) || car.model?.name || 'View car';
      return `[${ modelName }](/carslist?car=${ car.id })`;
   });

   return `Your saved cars: ${ links.join( ', ' ) }. Click a car to view its details.`;
};

function GeminiAssistant() {
   const cars = useSelector( store => store.list.allCars );
   const [ isOpen, setIsOpen ] = useState( false );
   const [ input, setInput ] = useState( '' );
   const [ isLoading, setIsLoading ] = useState( false );
   const [ messages, setMessages ] = useState( () => [
      createMessage( 'assistant', 'Hi! I can help you find a car that fits your trip or answer RentMyCar questions.' ),
   ] );
   const messagesRef = useRef( null );
   const inputRef = useRef( null );
   const launcherRef = useRef( null );
   const panelId = useId();
   const titleId = useId();
   const [ viewportSize, setViewportSize ] = useState( null );

   useEffect( () => {
      const messageList = messagesRef.current;
      if ( messageList ) messageList.scrollTop = messageList.scrollHeight;
   }, [ messages, isOpen, isLoading ] );

   useEffect( () => {
      if ( isOpen ) inputRef.current?.focus();
   }, [ isOpen ] );

   useEffect( () => {
      const viewport = window.visualViewport;
      if ( !isOpen || !viewport ) return;

      const updateViewport = () => setViewportSize({
         height: viewport.height,
         bottomOffset: Math.max( 0, window.innerHeight - viewport.height - viewport.offsetTop ),
      });
      updateViewport();
      viewport.addEventListener( 'resize', updateViewport );
      viewport.addEventListener( 'scroll', updateViewport );
      return () => {
         viewport.removeEventListener( 'resize', updateViewport );
         viewport.removeEventListener( 'scroll', updateViewport );
      };
   }, [ isOpen ] );

   const closeAssistant = () => {
      setIsOpen( false );
      launcherRef.current?.focus();
   };

   const sendMessage = async ( value ) => {
      const question = value.trim();
      if ( !question || isLoading ) return;

      setInput( '' );
      setMessages( current => [ ...current, createMessage( 'user', question ) ] );

      if ( /\b(favorites?|saved cars?)\b/i.test( question ) ) {
         setMessages( current => [ ...current, createMessage( 'assistant', getFavoriteCarsAnswer( cars ) ) ] );
         return;
      }

      setIsLoading( true );

      try {
         const answer = await askCarAssistant( question, cars );
         setMessages( current => [ ...current, createMessage( 'assistant', answer || 'I could not find an answer. Please try again.' ) ] );
      } catch ( error ) {
         const message = isFirebaseConfigured
            ? 'I could not reach the car assistant. Please try again in a moment.'
            : 'The assistant needs Firebase configuration before it can answer. Please complete the setup in the project .env file.';
         setMessages( current => [ ...current, createMessage( 'assistant', message ) ] );
         console.error( 'Gemini assistant error:', error );
      } finally {
         setIsLoading( false );
      }
   };

   return (
      <aside
         className = { styles.assistant }
         aria-label = "RentMyCar AI assistant"
         data-compact = { isOpen && viewportSize ? viewportSize.height <= 500 : undefined }
         style = { isOpen && viewportSize ? {
            '--assistant-viewport-height': `${ viewportSize.height }px`,
            '--assistant-keyboard-offset': `${ viewportSize.bottomOffset }px`,
         } : undefined }
         onKeyDown = { event => {
            if ( event.key === 'Escape' && isOpen ) {
               event.stopPropagation();
               closeAssistant();
            }
         } }
      >
         { isOpen && (
            <section id = { panelId } className = { styles.panel } aria-labelledby = { titleId }>
               <header className = { styles.header }>
                  <div>
                     <span>RENTMYCAR AI ASSISTANT</span>
                     <h2 id = { titleId }>Find your right car</h2>
                  </div>
                  <button type = "button" onClick = { closeAssistant } aria-label = "Close AI assistant"><FontAwesomeIcon icon = { faXmark } /></button>
               </header>
               <div ref = { messagesRef } className = { styles.messages } role = "log" aria-label = "Assistant conversation" aria-live = "polite">
                  { messages.map( message => (
                     <p key = { message.id } className = { message.role === 'user' ? styles.user : styles.bot }>
                        { renderMessage( message.text, () => setIsOpen( false ) ) }
                     </p>
                  )) }
                  { isLoading && <p className = { styles.bot }><FontAwesomeIcon icon = { faSpinner } spin /> Finding the best match…</p> }
               </div>
               <div className = { styles.suggestions }>
                  { SUGGESTIONS.map( suggestion => <button key = { suggestion } type = "button" disabled = { isLoading } onClick = { () => sendMessage( suggestion ) }>{ suggestion }</button> ) }
               </div>
               <form className = { styles.form } onSubmit = { event => { event.preventDefault(); sendMessage( input ); } }>
                  <label className = "srOnly" htmlFor = "gemini-question">Ask the car assistant</label>
                  <input ref = { inputRef } id = "gemini-question" value = { input } onChange = { event => setInput( event.target.value ) } placeholder = "Describe your trip…" disabled = { isLoading } />
                  <button type = "submit" disabled = { isLoading || !input.trim() } aria-label = "Send question"><FontAwesomeIcon icon = { faPaperPlane } /></button>
               </form>
               <p className = { styles.note }>AI suggestions are based on current listings. Confirm availability on the car listing.</p>
            </section>
         ) }
         <button ref = { launcherRef } className = { styles.launcher } type = "button" onClick = { () => isOpen ? closeAssistant() : setIsOpen( true ) } aria-expanded = { isOpen } aria-controls = { isOpen ? panelId : undefined }>
            <FontAwesomeIcon icon = { isOpen ? faArrowUp : faComments } />
            <span>{ isOpen ? 'Minimize AI' : 'Find a car' }</span>
         </button>
      </aside>
   );
}

export default GeminiAssistant;
