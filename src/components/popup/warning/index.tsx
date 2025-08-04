import { Button, Flex, Heading, Text, VStack } from '@chakra-ui/react'
import WarningIcon from '@/assets/warning.svg?react'

const Warning = (
  {
    title,
    description,
    onConfirm,
    onClose
  }: {
    title: string
    description?: string
    onConfirm?: () => void
    onClose?: () => void
  }) => {
  return (
    <VStack spacing={6} pb={8}  w={{ base: '28rem', md: '38rem' }}>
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
      <Flex w='full' align='center' justifyContent='center' mt='3rem' gap='2rem'>
        <Button variant='primaryPurple' bg='#1D1D2B80' w='full' onClick={onClose}>No</Button>
        <Button variant='primaryPurple' bg='#1D1D2B80' w='full' onClick={onConfirm}>Yes</Button>
      </Flex>
    </VStack>
  )
}
export default Warning
