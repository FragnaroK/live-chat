import classNames from 'classnames'
import '@App/App.css'
import ChatRoom from '@Chat/Room'
import useSettingsStore from '@Hook/useSettingsStore';
import useKeyboard from './hooks/useKeyboard';

function App() {
  const { settings: { disableAnimations } } = useSettingsStore();
  const { isVirtualKeyboardClosed } = useKeyboard();

  return (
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
  )
}

export default App
