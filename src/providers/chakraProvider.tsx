import {type ReactNode} from 'react'
import PropTypes from 'prop-types'
import {
  Alert,
  AlertIcon,
  AlertTitle,
  ChakraProvider as _ChakraProvider,
  ColorModeScript,
  Text,
  useColorMode
} from '@chakra-ui/react'
import theme from '@/styles/theme'
import SuccessIcon from '@/assets/successIcon.svg?react'
import ErrorIcon from '@/assets/error.svg?react'

const colorScheme = (
  status: string,
  isDark: boolean
): { bgColor: string, color: string, icon: ReactNode | null } => {
  switch (status) {
    case 'success':
      return {
        icon: (
          <SuccessIcon/>
        ),
        bgColor: '#0e0422f2',
        color: isDark ? 'white' : 'white'
      }
    case 'info':
      return {
        icon: (
          <Text
            as="span"
            fontSize="2.4rem"
            className="icon-notification"
            color="blue.300"
          />
        ),
        bgColor: '#0e0422f2',
        color: isDark ? 'white' : 'white'
      }
    case 'error':
      return {
        icon: (
          <ErrorIcon/>
        ),
        bgColor: '#0e0422f2',
        color: isDark ? 'white' : 'white'
        // color: isDark ? 'white' : 'black'
      }
    default:
      return {
        icon: null,
        bgColor: 'initial',
        color: 'initial'
      }
  }
}
export const ChakraProvider = ({children}: { children: ReactNode }) => {
  return (
    <_ChakraProvider
      theme={theme}
      toastOptions={{
        defaultOptions: {
          duration: 4000,
          containerStyle: {
            width: '36rem',
          },
          position: 'bottom', // it has styles with this keyword in the globalStyles.ts file
          render(props: any): React.ReactNode {
            const {colorMode} = useColorMode()
            const isDark = colorMode === 'dark'
            const {bgColor, color, icon} = colorScheme(
              props.status as string,
              isDark
            )

            return (
              <Alert
                borderRadius="1.2rem"
                bgColor={bgColor}
                color={color}
                boxShadow="2.8px 2.8px 1.87px 0px #FFFFFF1A inset, -1.87px 0px 1.87px 0px #FFFFFF33 inset"
                border='0.93px solid #FFFFFF1A'
                border-image-source='linear-gradient(166.94deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.191992) 24.06%, rgba(255, 255, 255, 0) 44.37%, rgba(255, 255, 255, 0) 78.06%, rgba(255, 255, 255, 0.3) 102.65%)'

                p="1.46rem"
                fontSize="1.4rem"
              >
                {icon ? (
                  <AlertIcon
                    boxSize="2.6rem"
                    display="flex"
                    alignItems="center"
                    mb='auto'
                    mr='1rem'
                  >
                    {icon}
                  </AlertIcon>
                ) : null}
                <AlertTitle m={0} fontSize="1.6rem" fontWeight='500' lineHeight='2rem' fontFamily='NeulisSans, sans-serif'>
                  {props.title}
                </AlertTitle>
              </Alert>
            )
          }
        }
      }}
    >
      <ColorModeScript initialColorMode={theme.config.initialColorMode}/>
      {children}
    </_ChakraProvider>
  )
}
ChakraProvider.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]).isRequired
}
