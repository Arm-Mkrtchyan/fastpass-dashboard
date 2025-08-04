import { Heading, Text, VStack } from '@chakra-ui/react'

const Error = ({
  title,
  description
}: {
  title: string
  description?: string
}) => {
  return (
    <VStack spacing={6} pb={8} minW="2xl">
      <Text
        as="span"
        className="icon-close-solid"
        fontSize="4rem"
        color="red.700"
      />
      <Heading size="md" fontSize="2rem">
        {title}
      </Heading>
      {description ? (
        <Text fontSize="1.4rem" textAlign="center">
          {description}
        </Text>
      ) : null}
    </VStack>
  )
}
export default Error
