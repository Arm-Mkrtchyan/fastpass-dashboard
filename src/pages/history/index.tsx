import { JSX } from 'react';
import dayjs from 'dayjs'
import { Heading, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tr } from "@chakra-ui/react";
import { useFetchHistory } from "@/hooks/queries/useFetchHistory.ts";
import { Spinner } from "@/components";

const History: () => JSX.Element = () => {
  const { data, isLoading } = useFetchHistory();

  const statusColor = (status: string): { color: string, bg: string } => {
    switch (status) {
      case 'accepted':
        return { color: 'green.400', bg: 'green.100' };
      case 'pending':
        return { color: 'yellow.500', bg: 'yellow.100' };
      case 'used':
        return { color: 'orange.300', bg: 'orange.50' };
      default:
        return { color: 'gray.500', bg: 'gray.100' };
    }
  }
  return (
    <>
      <Heading
        textAlign='center'
        mb='2rem'
        color='gray.550'
        fontSize='1.8rem'
      >
        Scan Ticket QR
      </Heading>
      <Text
        fontSize='1.4rem'
        color='gray.500'
        textAlign='center'
        maxW='30rem'
        margin='0 auto 4rem'
      >
        Align the ticket’s QR code within the frame to scan and check in
      </Text>

      { isLoading ? <Spinner
        w="50px"
        h="50px"
        size="4px"
        color="--chakra-colors-blue-300"
      /> : <TableContainer>
        <Table variant='striped' colorScheme='gray'>
          <Thead marginBottom="4">
            <Tr>
              <Th
                fontSize='1.4rem'
              >Ticket ID</Th>
              <Th
                fontSize='1.4rem'
              >Status</Th>
              <Th
                fontSize='1.4rem'
                isNumeric
              >Time</Th>
            </Tr>
          </Thead>
          <Tbody>
            { data?.map((item, index) => (
              <Tr key={ index }>
                <Td fontSize='1.4rem'>{ item.token_id }</Td>
                <Td fontSize='1.4rem'>
                  <Text
                    as='span'
                    color={ statusColor(item.status).color }
                    bg={ statusColor(item.status).bg }
                    fontSize='1.2rem'
                    rounded='2.2rem'
                    p='0.6rem 1.2rem'
                  >
                    { item.status }
                  </Text>
                </Td>
                <Td fontSize='1.4rem' isNumeric>
                  { dayjs(item.created_at).format('DD/MM/YYYY') }
                </Td>
              </Tr>
            )) }
          </Tbody>
        </Table>
      </TableContainer> }
    </>
  );
};

export default History;
