// frontend/src/components/Playlist.js
import React, { useState } from 'react'; // Step 1: Import useState
import { ListGroup, Button, Stack } from 'react-bootstrap';
import { initialSongs } from '../dummyData';

function Playlist() {
  // Step 2: Use useState to hold our list of songs.
  // 'songs' is our stateful list.
  // 'setSongs' is the special function we use to update the list.
  const [songs, setSongs] = useState(initialSongs);

  // Step 3: Create a function to handle deleting a song.
  const handleDelete = (songIdToDelete) => {
    // We create a new list that includes every song EXCEPT the one to be deleted.
    const updatedSongs = songs.filter(song => song.id !== songIdToDelete);
    // We update our state with this new, shorter list.
    setSongs(updatedSongs);
  };

  return (
    <>
      <h2>My Playlist</h2>
      <ListGroup>
        {songs.map((song) => (
          <ListGroup.Item key={song.id}>
            <Stack direction="horizontal" gap={3}>
              <div className="p-2">
                <strong>{song.title}</strong>
                <br />
                <small>{song.artist}</small>
              </div>
              <div className="p-2 ms-auto">{song.duration}</div>
              <div className="p-2">
                {/* Step 4: Call our handleDelete function when the button is clicked */}
                <Button 
                  variant="danger" 
                  size="sm"
                  onClick={() => handleDelete(song.id)}
                >
                  Delete
                </Button>
              </div>
            </Stack>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </>
  );
}

export default Playlist;