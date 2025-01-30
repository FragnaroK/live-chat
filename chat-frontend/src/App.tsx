import './App.css'
import ChatRoom from './components/ChatRoom'
import { UserProvider } from './providers/UserProvider'

function App() {

  return (
    <article className="App size-full">
      <UserProvider>
        <ChatRoom />
      </UserProvider>
    </article>
  )
}

export default App
