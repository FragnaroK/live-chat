import classNames from 'classnames'
import '@App/App.css'
import ChatRoom from '@Chat/Room'
import useSettingsProvider from '@Hook/useSettingsProvider'

function App() {
  const { settings: { disableAnimations } } = useSettingsProvider();
  return (
    <article className={classNames("App size-full", disableAnimations.value ? 'disableAnimations' : '')}>
        <ChatRoom />
    </article>
  )
}

export default App
