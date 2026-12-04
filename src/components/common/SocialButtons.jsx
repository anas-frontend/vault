import { FaGithub, FaGoogle } from 'react-icons/fa'
import Button from '../ui/Button'
import Divider from '../ui/Divider'

function SocialButtons({ text }) {
  return (
    <div className="mt-vault-lg flex flex-col gap-vault-md">
      <Divider text={text} />
      <div className="grid grid-cols-2 gap-vault-sm">
        <Button variant="oauth" onClick={() => console.log('google')}>
          <FaGoogle />
          Google
        </Button>
        <Button variant="oauth" onClick={() => console.log('github')}>
          <FaGithub />
          GitHub
        </Button>
      </div>
    </div>
  )
}

export default SocialButtons
