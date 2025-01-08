import './App.css'
import ChatRoom from './chat/components/ChatRoom'
import { UserProvider } from './providers/UserProvider'

function App() {

  return (
    <div className="App">
      <UserProvider>
        <ChatRoom />
      </UserProvider>
    </div>
  )
}

export default App
