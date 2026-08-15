import fs from 'fs';

let content = fs.readFileSync('src/components/Modals/AmenitiesModal.jsx', 'utf8');

// Replace top
content = content.replace(
  `  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);`,
  `  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
      document.body.classList.add('_pINcte');
    } else {
      document.body.classList.remove('_pINcte');
    }
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.classList.remove('_pINcte');
    };
  }, [isOpen, onClose]);`
);

content = content.replace(
  `<div className="_KpcKWX _PjnNJs _AmModal" onClick={onClose} role="dialog" aria-modal="true">
      <div className="_AmModalContent" onClick={e => e.stopPropagation()}>
        <div className="_TCWfOgp">
          <button className="_bNHEUf _ffpbhP" onClick={onClose} aria-label="Close">
            <span>
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', fill: 'none', height: '16px', width: '16px', stroke: 'currentColor', strokeWidth: 3, overflow: 'visible' }}>
                <path d="m6 6 20 20M26 6 6 26" />
              </svg>
            </span>
          </button>
        </div>
        <div className="_EpiBQR">
          <div className="_AmModalBody">
            <h2 className="_AmTitle">What this place offers</h2>`,
  `<div className="_yBjuYG _PjnNJs" onClick={onClose} role="dialog" aria-modal="true" aria-label="What this place offers">
      <div className="_mdAcnz" onClick={e => e.stopPropagation()}>
        <div className="_zwFSmY">
          <button className="_bNHEUf _cqnRCd" onClick={onClose} aria-label="Close">
            <span>
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', fill: 'none', height: '16px', width: '16px', stroke: 'currentColor', strokeWidth: 3, overflow: 'visible' }}>
                <path d="m6 6 20 20M26 6 6 26" />
              </svg>
            </span>
          </button>
        </div>
        <div className="_LsDhqL">
          <h2>What this place offers</h2>`
);

// Replace section classes
content = content.replaceAll('_AmSectionTitle', '_kxTitle');
content = content.replaceAll('_AmSection', '_kxKLYi');
content = content.replaceAll('<h3 className="_kxTitle">', '<h3>');
content = content.replaceAll('<div className="_AmList">', '<div>');

// Replace bottom
content = content.replace(
  `          </div>
        </div>
      </div>
    </div>
    
  );`,
  `        </div>
      </div>
    </div>
  );`
);

fs.writeFileSync('src/components/Modals/AmenitiesModal.jsx', content);
console.log('Successfully updated AmenitiesModal.jsx');
