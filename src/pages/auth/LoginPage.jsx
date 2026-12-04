import { useFormik } from 'formik'
import { FiLock, FiLogIn, FiMail, FiShield } from 'react-icons/fi'
import AuthHeader from '../../components/common/AuthHeader'
import AuthCard from '../../components/common/AuthCard'
import AuthFooter from '../../components/common/AuthFooter'
import SocialButtons from '../../components/common/SocialButtons'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import Checkbox from '../../components/ui/Checkbox'
import TextLink from '../../components/ui/TextLink'
import { PATHS } from '../../constants/paths'

function LoginPage() {
  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      remember: false,
    },
    onSubmit: (values) => {
      console.log(values)
    },
  })

  return (
    <>
      <AuthHeader
        icon={<FiShield />}
        badge="Secure Sign-in"
        title="Welcome back"
        subtitle="Sign in to your LinkVault account to access your saved links and collections."
      />
      <AuthCard>
        <form onSubmit={formik.handleSubmit} className="flex flex-col gap-vault-md">
          <Input
            label="Email address"
            name="email"
            type="email"
            icon={<FiMail />}
            placeholder="you@example.com"
            autoComplete="email"
            value={formik.values.email}
            onChange={formik.handleChange}
          />
          <Input
            label="Password"
            name="password"
            type="password"
            icon={<FiLock />}
            placeholder="••••••••"
            autoComplete="current-password"
            labelAction={
              <TextLink to={PATHS.forgotPassword}>Forgot password?</TextLink>
            }
            value={formik.values.password}
            onChange={formik.handleChange}
          />
          <Checkbox
            name="remember"
            checked={formik.values.remember}
            onChange={formik.handleChange}
          >
            Remember me on this device
          </Checkbox>
          <Button type="submit">
            <FiLogIn />
            Sign In
          </Button>
        </form>
        <SocialButtons text="Or continue with" />
        <AuthFooter
          text="Don't have an account?"
          linkText="Create one now"
          to={PATHS.register}
          arrow
        />
      </AuthCard>
    </>
  )
}

export default LoginPage
