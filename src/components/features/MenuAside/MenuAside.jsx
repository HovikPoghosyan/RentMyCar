import React, { 
   useEffect,
   useId,
   useRef,
   useState
} from 'react';
import { 
   useDispatch, 
   useSelector
} from 'react-redux';
import { 
   faCarRear,
   faGasPump,
   faCircleUser,
   faMapLocationDot,
   faBars,
   faXmark,
   faHandHoldingDollar,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import classNames from 'classnames';

import { setSelectedValues } from 'store/modules/menuReducer';
import { signOut } from 'store/modules/userReducer';

// import { getCountries, getModels } from 'CONSTANTS/Axios';
import { getModels, getCountries } from 'store/modules/menuReducer';

import PassengerSVG from 'assets/icons/Passenger';
import TransmissionSVG from 'assets/icons/Transmission';

import MenuRowHOC from 'components/commons/MenuRowHOC/MenuRowHOC';

import styles from './MenuAside.module.scss';

function MenuAside() {
   const dispatch = useDispatch();
   const [ isHovered, setIsHovered ] = useState( false );
   const [ isPinnedOpen, setIsPinnedOpen ] = useState( false );
   const toggleRef = useRef( null );
   const menuId = useId();
   const countries = useSelector( store => store.menu.countries );
   const carModels = useSelector( store => store.menu.models );
   const selectedCar = useSelector( store => store.list.selectedCar );
   const isAddCarPopupOpen = useSelector( state => state.list.isAddCarPopupOpen );
   const editingCar = useSelector( store => store.list.editingCar );
   const isBlocked = Boolean( isAddCarPopupOpen || editingCar || selectedCar );
   const isExpanded = !isBlocked && ( isHovered || isPinnedOpen );

   const toggleMenu = () => {
      setIsPinnedOpen( !isExpanded );
      setIsHovered( false );
   };

   const handleMouseEnter = () => {
      if ( !isBlocked && window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 769px)').matches ) {
         setIsHovered( true );
      }
   };

   const handleKeyDown = ( event ) => {
      if ( event.key === 'Escape' && isExpanded ) {
         event.stopPropagation();
         setIsPinnedOpen( false );
         setIsHovered( false );
         toggleRef.current?.focus();
      }
   };

   useEffect( () => { 
      if ( !carModels.length ) dispatch( getModels() );
      if ( !countries.length ) dispatch( getCountries() );
   }, [])

   const getData = ( newValues ) => {
      const name = newValues?.category;
      
      if ( newValues.values.length != 0 ) {
         let isUpdated = false;
         newValues.values.map( item => {
            const title = item?.title;
            if ( title == 'Min' || title == 'Max' ) {
               isUpdated = true;
               return dispatch( setSelectedValues({[ `${ title.toLowerCase() }${ name }` ]: item.value.name }) );
            }
         }) 
         if ( !isUpdated ) {
            return dispatch( setSelectedValues({[ name.toLowerCase() ]: newValues.values.map( item => item.value ) }) )
         } 
      } else if ( [ 'seats', 'price', 'bags' ].includes( name.toLowerCase() ) ) dispatch( setSelectedValues({ [ 'min' + name ]: [], [ 'max' + name ]: [] }) );
      else dispatch( setSelectedValues({ [ name.toLowerCase() ]: [] }) );
   }
   
   return ( 
      <div className = { styles.menuAsideContainer }>
      <aside
         aria-label = "Vehicle filters and account"
         className = { classNames( styles.menuAside, {[ styles.menuAsideIsExpanded ]: isExpanded }) }
         onMouseEnter = { handleMouseEnter }
         onMouseLeave = { () => setIsHovered( false ) }
         onKeyDown = { handleKeyDown }
      >
         <button
            ref = { toggleRef }
            type = "button"
            className = { styles.menuToggle }
            aria-label = { isExpanded ? 'Close menu' : 'Open menu' }
            aria-expanded = { isExpanded }
            aria-controls = { menuId }
            disabled = { isBlocked }
            onClick = { toggleMenu }
         >
            <FontAwesomeIcon icon = { isExpanded ? faXmark : faBars } aria-hidden = "true" />
            { isExpanded && <span>Close menu</span> }
         </button>
         <div id = { menuId } className = { styles.menuContents }>
         <MenuRowHOC title = "Account" icon = { <FontAwesomeIcon icon = { faCircleUser }/> } isOpen = { isExpanded }
            itemsList = {[{ name: 'Sign Out', functionality: () => { dispatch( signOut() ); localStorage.removeItem('user'); sessionStorage.removeItem('user') } }]}
         />
         <MenuRowHOC returnData = { getData } title = "Models" type = "check" icon = { <FontAwesomeIcon icon = { faCarRear }/> } isOpen = { isExpanded }
            itemsList = { carModels.map( car => { return { type: 'list', title: car.brand, list: car.models, listType: 'check' }}) }
         />
         <MenuRowHOC returnData = { getData } title = "Fuel" type = "check" icon = { <FontAwesomeIcon icon = { faGasPump }/> } isOpen = { isExpanded }
            itemsList = {[
               { name: "Dizel", type: "check",  functionality: () => {} }, 
               { name: "Petrol", type: "check",  functionality: () => {} }, 
               { name: "Gaz", type: "check",  functionality: () => {} }, 
               { name: "LPG", type: "check",  functionality: () => {} }
            ]}
         />
         <MenuRowHOC returnData = { getData } title = "Gears" type = "check" icon = { <TransmissionSVG /> } isOpen = { isExpanded }
            itemsList = {[
               { name: "Manual", type: "check",  functionality: () => {} }, 
               { name: "Automatic", type: "check",  functionality: () => {} }, 
            ]}
         />
         <MenuRowHOC returnData = { getData } title = "Seats" type = "check" icon = { <PassengerSVG /> } isOpen = { isExpanded }
            itemsList = {[
               { type: 'list', title: 'Min', list: Array.from({ length: 22 }, ( _, i ) => ({ name: i + 1 + ' Person' })), listType: 'select' },
               { type: 'list', title: 'Max', list: Array.from({ length: 22 }, ( _, i ) => ({ name: i + 1 + ' Person' })), listType: 'select' }
            ]}
         />
         <MenuRowHOC returnData = { getData } title = "Price" type = "check" icon = { <FontAwesomeIcon icon = { faHandHoldingDollar }/> } isOpen = { isExpanded }
            itemsList = {[
               { type: 'list', title: 'Min', list: Array.from({ length: 20 }, ( _, i ) => ({ name: (( i + 1 ) * 10 ) + '$' }) ), listType: 'select' },
               { type: 'list', title: 'Max', list: Array.from({ length: 20 }, ( _, i ) => ({ name: (( i + 1 ) * 10 ) + '$' }) ), listType: 'select' }]}
         />
         <MenuRowHOC returnData = { getData } title = "Locations" type = "check" icon = { <FontAwesomeIcon icon = { faMapLocationDot }/> } isOpen = { isExpanded }
            itemsList = { countries.map( location => { return { type: 'list', title: location.county, list: location.cities, listType: 'check' }}) }
         />
         </div>
      </aside>
      </div>
   )
}

export default MenuAside;
