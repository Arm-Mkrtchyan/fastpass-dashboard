import { Flex, Heading, Text, VStack } from '@chakra-ui/react'
import WarningIcon from '@/assets/warning.svg?react'
import { Spinner } from "@/components";

const Loading = (
  {
    title,
    description,
  }: {
    title: string
    description?: string
  }) => {
  return (
    <VStack spacing={6} pb={8} w={{ base: '28rem', md: '38rem' }}>
      <Flex w='full' align='center'>
        <WarningIcon/>
        {title && (
          <Heading ml='1rem' size="md" fontSize="2rem">
            {title}
          </Heading>
        )}
      </Flex>
      {description && (
        <Text fontSize="1.8rem" lineHeight='3rem' color='#E0E6ECCC' mt='1rem'>
          {description}
        </Text>
      )}
      <Spinner
        w="50px"
        h="50px"
        size="4px"
        color="--chakra-colors-blue-300"
      />
    </VStack>
  )
}
export default Loading
