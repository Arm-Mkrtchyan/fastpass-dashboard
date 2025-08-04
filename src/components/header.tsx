import {
  Box,
  Flex,
  Link
} from '@chakra-ui/react'

export const Header = () => {

  return (
    <Box
      zIndex={ 5000 }
      position="fixed"
      as="header"
      w="full"
      borderStyle={ 'solid' }

      // h={{ base: HEADER_SIZE.mobile, md: HEADER_SIZE.desktop }}
      py={ { base: '1.2rem', md: '1.6rem' } }
      px={ '4rem' }
    >
      <Flex
        minH={ '4rem' }
        maxW={ {
          base: 'calc(1352px + 2rem)',
          '4xl': 'max(calc(1352px + 2rem), 90vw)'
        } }
        justify="space-between"
        margin="0 auto"
        align={ 'center' }
      >
  header
      </Flex>
    </Box>
  )
}
