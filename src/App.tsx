import classNames from 'classnames'
import '@App/App.css'
import ChatRoom from '@Chat/Room'
import useSettingsStore from '@Hook/useSettingsStore';
import Settings from './components/modal/settings/Settings';
import useKeyboard from './hooks/useKeyboard';
import Help from './components/modal/Help';

function App() {
  const { settings: { disableAnimations } } = useSettingsStore();
  const { isVirtualKeyboardClosed } = useKeyboard();

  return (
    <>
      <Settings />
      <Help />
      <article
        className={
          classNames(
            'size-full bg-base-300 overflow-hidden',
            {
              'disableAnimations': disableAnimations.value,
              'keyboard-open': !isVirtualKeyboardClosed
            }
          )
        }
        id="App">
        <ChatRoom />
      </article>
    </>
  )
}

export default App
