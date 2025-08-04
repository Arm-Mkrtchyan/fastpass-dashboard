import { Button, Flex, Text } from '@chakra-ui/react'
import { useNavigate } from 'react-router'
import { ROUTE_PATHS } from '@/utils/constants'

export const RootErrorBoundary = () => {
  const navigate = useNavigate()

  const goToDashboard = () => {
    navigate(ROUTE_PATHS.SCANNER)
  }

  return (
    <Flex
      w="100vw"
      h="100vh"
      flexDir="column"
      alignItems="center"
      justifyContent="center"
      p="1.2rem"
    >
      <Text
        as="span"
        className="icon-wrong"
        fontSize="5.2rem"
        color={'gray.10'}
      />
      <Text
        mt="1.6rem"
        fontSize="1.6rem"
        lineHeight="1.9rem"
        fontWeight="600"
        color={'gray.10'}
      >
        Something went wrong!
      </Text>
      <Text
        as="span"
        fontSize="1.4rem"
        lineHeight="2.1rem"
        fontWeight={600}
        color={'gray.10'}
        padding="1.2rem 0"
        textAlign="center"
      >
        There was a problem processing this request. <br />
        Please try again later or go back to the main page.
      </Text>
      <Button
        onClick={goToDashboard}
        aria-label="Go to Dashboard"
      >
        Go to Dashboard
      </Button>
    </Flex>
  )
}
