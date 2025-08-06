import { useRef } from 'react'
import {
  Heading,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  useColorModeValue
} from '@chakra-ui/react'
import Connect from '@/components/popup/connect'
import Error from '@/components/popup/error'
import { POPUP_TYPES } from "@/utils/constants";
import Warning from "@/components/popup/warning";
import Loading from "@/components/popup/loading";
import { usePopup } from "@/providers/popupProvider";

function Popup() {
  const overlayColor = useColorModeValue(
    'var(--chakra-colors-blackAlpha-600)',
    '#1e20247d'
  )
  const {
    popupData,
    popupSettings,
    popupTitle,
    motionPreset,
    popupType,
    isOpen,
    onCloseComplete,
    onClose
  } = usePopup()
  const modalRef = useRef(null)

  const renderContent = () => {
    switch (popupType) {
      case POPUP_TYPES.ERROR:
        return <Error {...(popupData as any)} />
      case POPUP_TYPES.CONNECT_WALLET:
        return <Connect {...(popupData as any)} />
      case POPUP_TYPES.WARNING:
        return <Warning {...(popupData as any)} />
      case POPUP_TYPES.LOADING:
        return <Loading {...(popupData as any)} />
      default:
        return <div>Unknown popup type</div>
    }
  }

  return (
    <Modal
      initialFocusRef={modalRef}
      key={motionPreset}
      isCentered
      isOpen={isOpen}
      onClose={onClose}
      size="3xl"
      onCloseComplete={onCloseComplete}
      preserveScrollBarGap
      motionPreset={motionPreset as any}
      closeOnOverlayClick={popupSettings.closeOnOverlayClick}
    >
      <ModalOverlay bg={overlayColor} backdropFilter="blur(2px)"/>
      <ModalContent
        ref={modalRef}
        p="2.4rem"
        borderRadius="2.4rem"
        // bg={gray10_gray700}
        backgroundColor="white"
        backdropFilter="blur(20px)"
        boxShadow="0 0.33px 7.91px -0.33px #0000002E"

        w={{
          xs: 'calc(100% - 1.6rem)',
          base: 'calc(100% - 3.9rem)',
          md: 'fit-content'
        }}
        maxW="fit-content"
      >
        {popupTitle ? (
          <ModalHeader p={0}>
            <Heading variant="page-title" fontSize="2.2rem">
              {popupTitle}
            </Heading>
          </ModalHeader>
        ) : null}
        {!popupSettings.hideCloseIcon && (
          <ModalCloseButton fontSize="1.2rem" top="2.4rem" right="2.4rem"/>
        )}
        <ModalBody
          mt={popupSettings.hideCloseIcon ? '0' : '3.2rem'}
          p={0}
          {...popupSettings.modalBodyProps}
        >
          {renderContent()}
        </ModalBody>
      </ModalContent>
    </Modal>
  )
}

export default Popup
