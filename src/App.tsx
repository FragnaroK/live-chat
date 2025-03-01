import classNames from 'classnames'
import '@App/App.css'
import ChatRoom from '@Chat/Room'
import useSettingsStore from '@Hook/useSettingsStore';
import Settings from './components/provider/settings/Settings';

function App() {
  const { settings: { disableAnimations } } = useSettingsStore();
  return (
    <>
      <Settings />
      <article className={classNames('size-full', disableAnimations.value ? 'disableAnimations' : '')} id="App">
        <ChatRoom />
      </article>
    </>
  )
}

export default App
