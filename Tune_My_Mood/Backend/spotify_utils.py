import spotipy
from spotipy.oauth2 import SpotifyClientCredentials

#Function to create and return a Soptipy spotify client using credentials flow 
def get_spotify_client():
    return spotipy.Spotify(auth_manager=SpotifyClientCredentials(
        client_id="f742d7fb49654cc38241cefdfc9bcb19", #Spotify client Id
        client_secret="b8bd8ee89fe4460c926dc0125913753a" #Spotify app client secret
    ))

#Function to fetch spotify tracks matching an emotion
def get_songs_for_emotion(emotion, num_songs=5):
    sp = get_spotify_client()
    query = f"{emotion} mood"
    results = sp.search(q=query, type="track", limit=num_songs) #Search spotify tracks matching query
    tracks = [] #list to store tracks
    for item in results["tracks"]["items"]: #Iterate through each track item in the results
        track_info = {
            "name": item["name"],
            "artist": item["artists"][0]["name"],
            "spotify_url": item["external_urls"]["spotify"],
            "preview_url": item.get("preview_url")  # May be None
        }
        tracks.append(track_info)
    return tracks