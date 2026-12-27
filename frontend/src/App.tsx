import classNames from 'classnames'
import '@Style/App.css'
import ChatRoom from '@App/components/features/chat/Room'
import useSettingsStore from '@App/stores/settings';
import useKeyboard from './hooks/useKeyboard';
import { Toaster } from 'react-hot-toast';
import { Const } from './lib/constants';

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
      <Toaster toastOptions={Const.toast.options} containerStyle={Const.toast.containerStyle} />
    </article>
  )
}

export default App
