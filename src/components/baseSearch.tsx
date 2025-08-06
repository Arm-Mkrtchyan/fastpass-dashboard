import { memo, useRef } from 'react'
import { Flex, Icon, Input } from '@chakra-ui/react'
import { HiOutlineSearch } from 'react-icons/hi'

const BaseSearch = () => {
  const fieldRef = useRef<HTMLInputElement>(null)

  const onFocusField = () => {
    fieldRef.current?.focus()
  }

  return (
    <Flex position="relative" onClick={onFocusField}>
      <Icon
        cursor="text"
        position="absolute"
        zIndex={1}
        fontSize="2rem"
        color="gray.600"
        inset={0}
        my="auto"
        ml="1.6rem"
        as={HiOutlineSearch}
      />
      <Input
        type="text"
        ref={fieldRef}
        placeholder="Search Event"
        size="lg"
        variant="base"
        w="full"
        pl="4.4rem"
        pr="5rem"
      />

    </Flex>
  )
}
export default memo(BaseSearch)
