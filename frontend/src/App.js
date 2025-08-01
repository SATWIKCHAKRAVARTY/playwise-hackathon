// frontend/src/App.js
import { Container } from 'react-bootstrap';
import Playlist from './components/Playlist'; // Import our new component

function App() {
  return (
    <Container className="mt-4">
      <h1>PlayWise Engine</h1>
      <hr />
      <Playlist /> {/* Display the Playlist component here */}
    </Container>
  );
}

export default App;