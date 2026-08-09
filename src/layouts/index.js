import React from 'react';
import App from '../containers/App';

export default function Layouts() {
  return (
    <div>
      <main>
        <App />
      </main>
      <footer style={{ width: '90vw', margin: 'auto', textAlign: 'center' }}>
        Original game by devrsi0n. Maintained as a self-contained open-source build.
      </footer>
    </div>
  );
}
