import React, { useState, useEffect, useRef } from 'react';
import Header from '../components/Header/Header';
import ListingHeader from '../components/ListingHeader/ListingHeader';
import HeroGallery from '../components/HeroGallery/HeroGallery';
import ListingSpecs from '../components/ListingDetails/ListingSpecs';
import GuestFavorite from '../components/ListingDetails/GuestFavorite';
import HostInfo from '../components/ListingDetails/HostInfo';
import HostHighlights from '../components/ListingDetails/HostHighlights';
import Description from '../components/ListingDetails/Description';
import SleepingArrangements from '../components/ListingDetails/SleepingArrangements';
import Amenities from '../components/Amenities/Amenities';
import ListingCalendar from '../components/Calendar/ListingCalendar';
import Reviews from '../components/Reviews/Reviews';
import Location from '../components/Location/Location';
import HostProfile from '../components/HostProfile/HostProfile';
import ThingsToKnow from '../components/ThingsToKnow/ThingsToKnow';
import MoreStaysNearby from '../components/MoreStaysNearby/MoreStaysNearby';
import StickyNav from '../components/StickyNav/StickyNav';
import BookingCard from '../components/BookingCard/BookingCard';
import PhotoTourModal from '../components/Modals/PhotoTourModal';
import LightboxModal from '../components/Modals/LightboxModal';
import Toast from '../components/Modals/Toast';

export default function ListingPage() {
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [initialRoomId, setInitialRoomId] = useState(null);
  const [initialImageIdx, setInitialImageIdx] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const savedScrollY = useRef(0);

  const parseUrlState = () => {
    const params = new URLSearchParams(window.location.search);
    const modal = params.get('modal');
    const modalItem = params.get('modalItem');

    if (modal === 'PHOTO_TOUR_SCROLLABLE') {
      if (modalItem !== null && !isNaN(parseInt(modalItem))) {
        const idx = parseInt(modalItem) - 1000;
        return { isTourOpen: true, isLightboxOpen: true, lightboxIndex: idx >= 0 ? idx : 0, initialRoomId: null, initialImageIdx: null };
      }
      return { isTourOpen: true, isLightboxOpen: false, lightboxIndex: 0, initialRoomId: null, initialImageIdx: null };
    }
    return { isTourOpen: false, isLightboxOpen: false, lightboxIndex: 0, initialRoomId: null, initialImageIdx: null };
  };

  useEffect(() => {
    const syncStateFromUrl = () => {
      const s = parseUrlState();
      if (s.isTourOpen || s.isLightboxOpen) {
        document.body.classList.add('_pINcte');
      } else {
        document.body.classList.remove('_pINcte');
      }
      setIsTourOpen(s.isTourOpen);
      setIsLightboxOpen(s.isLightboxOpen);
      setLightboxIndex(s.lightboxIndex);
    };

    syncStateFromUrl();
    window.addEventListener('popstate', syncStateFromUrl);
    return () => window.removeEventListener('popstate', syncStateFromUrl);
  }, []);

  const handleShowToast = (msg) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => {
      setToastVisible(false);
    }, 3000);
  };

  // Main Hero image or "Show all photos" click handler
  const handleOpenTour = (heroItem = null) => {
    savedScrollY.current = window.scrollY;
    document.body.classList.add('_pINcte');

    // Always update URL to ?modal=PHOTO_TOUR_SCROLLABLE
    window.history.pushState(null, '', '?modal=PHOTO_TOUR_SCROLLABLE');
    setIsTourOpen(true);
    setIsLightboxOpen(false);

    if (heroItem !== null) {
      setInitialRoomId(heroItem.roomId);
      setInitialImageIdx(heroItem.tourIdx);
    } else {
      setInitialRoomId(null);
      setInitialImageIdx(null);
    }
  };

  const handleCloseTour = () => {
    window.history.pushState(null, '', window.location.pathname);
    setIsTourOpen(false);
    setIsLightboxOpen(false);
    document.body.classList.remove('_pINcte');
    window.scrollTo(0, savedScrollY.current);
  };

  // Clicking an image inside Photo Tour opens Lightbox
  const handleSelectImageInTour = (idx) => {
    window.history.pushState(null, '', `?modal=PHOTO_TOUR_SCROLLABLE&modalItem=${1000 + idx}`);
    setLightboxIndex(idx);
    setIsLightboxOpen(true);
  };

  const handleCloseLightbox = () => {
    window.history.pushState(null, '', '?modal=PHOTO_TOUR_SCROLLABLE');
    setIsLightboxOpen(false);
  };

  const handleNavigateLightbox = (newIdx) => {
    window.history.replaceState(null, '', `?modal=PHOTO_TOUR_SCROLLABLE&modalItem=${1000 + newIdx}`);
    setLightboxIndex(newIdx);
  };

  return (
    <div className="listing-page">
      <StickyNav onShowToast={handleShowToast} />
      <Header />
      <div className="_zcNtKV">
        <ListingHeader onShowToast={handleShowToast} />
        <HeroGallery onOpenTour={handleOpenTour} />

        <div className="_lhKJir">
          <div className="_joiPBF" id="contentLeft">
            <ListingSpecs />
            <GuestFavorite />
            <HostInfo />
            <HostHighlights />
            <Description />
            <SleepingArrangements />
            <Amenities />
            <ListingCalendar />
          </div>
          <BookingCard onShowToast={handleShowToast} />
        </div>

        <div id="wideSections" className="_SPYgTj">
          <Reviews />
          <Location />
          <HostProfile onShowToast={handleShowToast} />
          <ThingsToKnow />
          <MoreStaysNearby />
        </div>
      </div>


      {/* Modals */}
      <PhotoTourModal
        isOpen={isTourOpen}
        onClose={handleCloseTour}
        onSelectImage={handleSelectImageInTour}
        onShowToast={handleShowToast}
        initialRoomId={initialRoomId}
        initialImageIdx={initialImageIdx}
      />
      <LightboxModal
        isOpen={isLightboxOpen}
        imageIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onNavigate={handleNavigateLightbox}
        onOpenGrid={() => {
          window.history.pushState(null, '', '?modal=PHOTO_TOUR_SCROLLABLE');
          setIsLightboxOpen(false);
          setIsTourOpen(true);
        }}
      />
      <Toast message={toastMessage} visible={toastVisible} />
    </div>
  );
}
