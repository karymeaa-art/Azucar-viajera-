import { useEffect, useRef, useState } from 'react'
import { registerSW } from 'virtual:pwa-register'

function getInstallInstructions() {
  const isAppleMobile = /iPad|iPhone|iPod/.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

  return isAppleMobile
    ? 'En Safari, toca Compartir y elige «Añadir a pantalla de inicio».'
    : 'Abre el menú del navegador y elige «Instalar aplicación» o «Añadir a pantalla de inicio».'
}

function PwaControls({ showControls }) {
  const [installPrompt, setInstallPrompt] = useState(null)
  const [isInstalled, setIsInstalled] = useState(() => (
    window.matchMedia('(display-mode: standalone)').matches
    || navigator.standalone === true
  ))
  const [showInstallHelp, setShowInstallHelp] = useState(false)
  const [installError, setInstallError] = useState('')
  const [updateAvailable, setUpdateAvailable] = useState(false)
  const [confirmUpdate, setConfirmUpdate] = useState(false)
  const [updating, setUpdating] = useState(false)
  const [updateError, setUpdateError] = useState('')
  const updateServiceWorker = useRef(null)

  useEffect(() => {
    const standaloneQuery = window.matchMedia('(display-mode: standalone)')
    const updateInstalledState = () => {
      setIsInstalled(standaloneQuery.matches || navigator.standalone === true)
    }
    const onInstallPrompt = (event) => {
      event.preventDefault()
      setInstallPrompt(event)
    }
    const onInstalled = () => {
      setIsInstalled(true)
      setInstallPrompt(null)
      setShowInstallHelp(false)
    }

    standaloneQuery.addEventListener('change', updateInstalledState)
    window.addEventListener('beforeinstallprompt', onInstallPrompt)
    window.addEventListener('appinstalled', onInstalled)

    return () => {
      standaloneQuery.removeEventListener('change', updateInstalledState)
      window.removeEventListener('beforeinstallprompt', onInstallPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return undefined

    try {
      updateServiceWorker.current = registerSW({
        immediate: true,
        onNeedRefresh: () => setUpdateAvailable(true),
        onRegisterError: (error) => {
          console.error('No se pudo registrar el Service Worker de Azúcar Viajera.', error)
          setUpdateError('No se pudo comprobar si hay actualizaciones.')
        },
      })
    } catch (error) {
      console.error('No se pudo registrar el Service Worker de Azúcar Viajera.', error)
    }

    return () => {
      updateServiceWorker.current = null
    }
  }, [])

  const installApp = async () => {
    if (!installPrompt) {
      setShowInstallHelp((visible) => !visible)
      return
    }

    try {
      await installPrompt.prompt()
      const { outcome } = await installPrompt.userChoice
      setInstallPrompt(null)
      if (outcome === 'accepted') setShowInstallHelp(false)
    } catch (error) {
      console.error('No se pudo iniciar la instalación de Azúcar Viajera.', error)
      setInstallError('No se pudo abrir la instalación. Inténtalo desde el menú del navegador.')
    }
  }

  const applyUpdate = async () => {
    const update = updateServiceWorker.current
    if (!update) {
      setUpdateError('No se pudo aplicar la actualización. Vuelve a cargar la página más tarde.')
      setConfirmUpdate(false)
      return
    }

    setUpdating(true)
    setUpdateError('')
    try {
      await update(true)
    } catch (error) {
      console.error('No se pudo aplicar la actualización de Azúcar Viajera.', error)
      setUpdating(false)
      setConfirmUpdate(false)
      setUpdateError('No se pudo aplicar la actualización. Inténtalo de nuevo más tarde.')
    }
  }

  if (!showControls) return null

  return (
    <aside className="pwa-controls" aria-label="Instalación y actualizaciones">
      {!isInstalled && (
        <div className="pwa-card">
          <button className="pwa-action" type="button" onClick={installApp}>
            {installPrompt ? 'Instalar Azúcar Viajera' : 'Cómo instalar'}
          </button>
          {showInstallHelp && (
            <div className="pwa-message" role="status">
              <span>{getInstallInstructions()}</span>
              <button
                className="pwa-dismiss"
                type="button"
                aria-label="Cerrar instrucciones de instalación"
                onClick={() => setShowInstallHelp(false)}
              >
                ×
              </button>
            </div>
          )}
          {installError && <p className="pwa-error" role="alert">{installError}</p>}
        </div>
      )}

      {updateAvailable && (
        <div className="pwa-card">
          <p className="pwa-message" role="status">Hay una nueva versión disponible.</p>
          {confirmUpdate ? (
            <>
              <p className="pwa-message">
                Actualizar recargará la aplicación. El progreso guardado se conservará.
              </p>
              <div className="pwa-actions">
                <button
                  className="pwa-secondary"
                  type="button"
                  disabled={updating}
                  onClick={() => setConfirmUpdate(false)}
                >
                  Cancelar
                </button>
                <button
                  className="pwa-action"
                  type="button"
                  disabled={updating}
                  onClick={applyUpdate}
                >
                  {updating ? 'Actualizando…' : 'Confirmar actualización'}
                </button>
              </div>
            </>
          ) : (
            <button
              className="pwa-action"
              type="button"
              onClick={() => setConfirmUpdate(true)}
            >
              Actualizar ahora
            </button>
          )}
        </div>
      )}
      {updateError && <p className="pwa-error" role="alert">{updateError}</p>}
    </aside>
  )
}

export default PwaControls
