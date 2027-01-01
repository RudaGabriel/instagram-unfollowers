// Ajustes aplicados ao bundle do projeto InstagramUnfollowers antes da injeção na GETFL().
// Cada âncora precisa casar exatamente uma vez no bundle original; se qualquer uma falhar, nada é publicado.
// As funções rgApp.* ficam em scripts/upstream-runtime.js.
import crypto from "node:crypto";
import { TEXTOS_PT } from "./upstream-pt.mjs";

export const sha256 = texto => crypto.createHash("sha256").update(texto, "utf8").digest("hex");

// Textos do app em linguagem formal e sem símbolos: [chave, texto original, texto novo].
const TEXTOS_DO_APP = {
    en: [
        ["launchTitle", "Find the follows that do not follow back.", "Find the accounts that do not follow you back."],
        ["launchDescription", "Scan your Instagram follows, review risk signals, protect whitelisted accounts, and act only on the users you select.", "Scan the accounts you follow, review risk signals, protect whitelisted accounts, and act only on the accounts you select."],
        ["scanNoticeBanner", "\u26A1 Fetching accounts in real time...", "Retrieving accounts in real time."],
        ["copiedToClipboard", "List copied to clipboard!", "The list was copied to the clipboard."],
        ["unfollowDisabledPartialScan", "Unfollow disabled: the scan did not finish completely.", "Unfollow is disabled because the scan did not finish completely."],
        ["scanner", "Scanner", "Scan"],
        ["filters", "Filter", "Filters"],
        ["noPic", "No Pic", "No Picture"],
        ["searchPlaceholder", "Search users...", "Search users"],
        ["filterClearConfirm", "Changing filter options will clear selected users", "Changing the filters clears the selected users."],
        ["partialScanWarning", "\u26A0\uFE0F Incomplete scan: it was interrupted before every account was checked, so some non-followers may be missing. Mass unfollow is disabled to protect your account.", "Incomplete scan: it was interrupted before every account was checked, so some accounts that do not follow you back may be missing. Unfollow is disabled to protect your account."],
        ["scanInProgressWait", "Scan in progress: please wait until scan finishes to unfollow.", "A scan is in progress. Wait until it finishes to unfollow."],
        ["selectAtLeastOneUser", "Must select at least a single user to unfollow", "Select at least one user to unfollow."],
        ["settingsWarning1", "WARNING: Modifying these settings can lead to your account being banned.", "Changing these settings may lead to restrictions on your account."],
        ["settingsWarning2", "USE IT AT YOUR OWN RISK!!!!", "Use these settings at your own risk."],
        ["warningPrefix", "WARNING:", "Warning:"],
        ["clearWhitelistConfirm", "Are you sure you want to clear your whitelist?", "Do you want to clear your whitelist?"],
        ["whitelistExported", "Whitelist exported successfully!", "The whitelist was exported."],
        ["whitelistCleared", "Whitelist cleared!", "The whitelist was cleared."],
        ["pasteWhitelistPlaceholder", "Paste usernames here (separated by commas, spaces, or newlines)...", "Paste usernames here, separated by commas, spaces, or line breaks."],
        ["pastedUsersAdded", "Added %s new users to whitelist!", "New users added to the whitelist: %s."],
        ["noUsers", "No users", "The whitelist is empty."],
        ["invalidWhitelistFile", "Invalid file format: Expected an array of users", "Invalid file format: a list of users was expected."],
        ["invalidWhitelistUsers", "Invalid file format: Users missing required fields (id, username)", "Invalid file format: required fields are missing (id, username)."],
        ["failedToParseWhitelist", "Failed to parse JSON file: %s", "The JSON file could not be read: %s"],
        ["mergedWhitelist", "Merged successfully! Added %s new users (%s imported, %s duplicates skipped)", "The whitelists were merged. New users: %s. Imported: %s. Duplicates skipped: %s."],
        ["replacedWhitelist", "Replaced whitelist with %s users", "The whitelist was replaced. Users: %s."],
        ["allDone", "All DONE!", "The queue has finished."],
        ["failedToUnfollow", "Failed to unfollow", "Could not unfollow"],
        ["scanCompleted", "Scanning completed!", "The scan is complete."],
        ["scanFailedFollowing", "Scan failed: could not load your following list from Instagram.", "The scan failed: the list of accounts you follow could not be loaded from Instagram."],
        ["scanFailedFollowers", "Scan failed: could not load your followers list from Instagram.", "The scan failed: your list of followers could not be loaded from Instagram."],
        ["scanAccountChanged", "Instagram account changed. Start a new scan for the current account.", "The Instagram account has changed. Start a new scan for the current account."],
        ["indexingFollowersProgress", "Indexing followers (%s loaded)...", "Loading followers. Loaded: %s."],
        ["scanningFollowingProgress", "Checking followed accounts (%s checked)...", "Checking the accounts you follow. Checked: %s."],
        ["partialScanInterrupted", "Partial scan: checked %s accounts, but scan was interrupted.", "Partial scan: %s accounts were checked before the scan was interrupted."],
        ["rateLimitPause", "Instagram cooldown active. Pausing for %s seconds before retrying...", "Instagram requested a pause. The scan will try again in %s seconds."],
        ["sleepingSafety", "Sleeping %s seconds to prevent getting temp blocked", "Waiting %s seconds to reduce the risk of a temporary block."],
        ["loadedFromCache", "Loaded %s accounts from cache!", "Accounts loaded from the previous scan: %s."],
        ["actionBlockedWarning", "\u26A0\uFE0F Instagram Action Block detected (feedback_required). Unfollow queue stopped to protect your account.", "Instagram blocked the action (feedback_required). The unfollow queue was stopped to protect your account."],
        ["scanUnexpectedError", "Scan stopped due to an unexpected error. Check the console for details.", "The scan stopped because of an unexpected error. See the browser console for details."],
        ["sessionTokenMissing", "Could not find your Instagram session token (csrftoken). Reload Instagram and log in again.", "The Instagram session token (csrftoken) was not found. Reload Instagram and log in again."],
        ["dragDropPendingJson", "Drag & drop your", "Select or drag"],
        ["noPendingRequestsFound", "No pending follow requests found in this file.", "No pending follow requests were found in this file."],
        ["couldNotReadFile", "Could not read the file: %s", "The file could not be read: %s"],
        ["failedToReadFile", "Failed to read the file", "The file could not be read."],
        ["selectJsonFile", "Please select a .json file (pending_follow_requests.json).", "Select a .json file (pending_follow_requests.json)."],
        ["dropJsonFile", "Please drop a .json file (pending_follow_requests.json).", "Drop a .json file (pending_follow_requests.json)."],
        ["crStatusRunning", "Working…", "Processing"],
        ["crStatusDone", "Done", "Completed"],
        ["crLiveScanning", "Scanning… %s/%s · %s left", "Scanning %s of %s. Time remaining: %s."],
        ["crLiveCancelling", "Cancelling… %s/%s · %s left", "Cancelling %s of %s. Time remaining: %s."],
        ["crNothingToCopy", "Nothing to copy yet — load a file first", "There is nothing to copy yet. Load a file first."],
        ["crNothingToExport", "Nothing to export yet — load a file first", "There is nothing to export yet. Load a file first."],
        ["crCopyFailed", "Could not copy to clipboard", "The list could not be copied to the clipboard."],
        ["crSessionExpired", "Instagram session expired - log in again and reload the tool", "The Instagram session has expired. Log in again and reload the page."],
        ["crAccountChanged", "Instagram account changed. Go back and load the file again for the current account.", "The Instagram account has changed. Go back and load the file again for the current account."],
        ["crKeepsRefusing", "Instagram keeps refusing requests - stopped. Check you are logged in, wait a while and retry", "Instagram continues to refuse the requests, so the queue was stopped. Confirm that you are logged in, wait, and try again."],
        ["crCooldownRetry", "Instagram cooldown - retry %s/%s", "Instagram requested a pause. Attempt %s of %s."],
        ["crWaitRecycle", "Wait for the recycle to finish", "Wait until the recycling finishes."],
        ["crNoUnverifiedLeft", "No unverified requests left to scan", "There are no unverified requests left to scan."],
        ["crSleepingTempBlock", "Sleeping to prevent getting temp blocked", "Waiting to reduce the risk of a temporary block."],
        ["crScanStopped", "Scan stopped — %s scanned · %s left", "The scan was stopped. Scanned: %s. Remaining: %s."],
        ["crPartPending", "%s pending", "pending: %s"],
        ["crPartFollowing", "%s following", "following: %s"],
        ["crPartResolved", "%s resolved", "resolved: %s"],
        ["crPartNotFound", "%s not found", "not found: %s"],
        ["crPartLeft", "%s left", "remaining: %s"],
        ["crScanResult", "Scan: %s", "Scan complete: %s."],
        ["crCsrfMissing", "csrftoken cookie not found — are you logged in to Instagram?", "The csrftoken cookie was not found. Confirm that you are logged in to Instagram."],
        ["crSelectAccountFirst", "Select at least one account first (scan to find pending/following)", "Select at least one account. Run a scan to find pending requests and followed accounts."],
        ["crCoolingDown", "Cooling down to avoid a temp block", "Waiting to reduce the risk of a temporary block."],
        ["crNetworkSkipped", " · %s skipped (could not be confirmed)", " Skipped: %s (could not be confirmed)."],
        ["crStoppedDone", "Stopped — %s done%s", "The queue was stopped. Processed: %s.%s"],
        ["crDoneSummary", "Done: %s processed · %s failed%s", "The queue has finished. Processed: %s. Failed: %s.%s"],
        ["crNotScanned", "%s not found or not yet scanned", "%s was not found or has not been scanned yet."],
        ["crRecycleRefused", "Instagram is refusing requests right now - %s not recycled, try again later", "Instagram is refusing requests at the moment. %s was not recycled. Try again later."],
        ["crCancelFailed", "Could not confirm the cancel of %s", "The cancellation of %s could not be confirmed."],
        ["crRefollowRefused", "Instagram is refusing requests - %s cancelled but not re-followed, marked unverified", "Instagram is refusing requests. The request to %s was cancelled but not sent again, and was marked as unverified."],
        ["crRefollowFailed", "Cancel succeeded but failed to resend to %s — marked unverified for re-scan", "The request was cancelled, but could not be sent again to %s. It was marked as unverified for a new scan."],
        ["crRecycleAborted", "Recycle stopped so no more protected requests are cancelled", "The recycling was stopped so that no other protected request is cancelled."],
        ["crFilterClearsSelection", "Changing filter options will clear selected accounts", "Changing the filters clears the selected accounts."],
        ["crImportNotArray", "Invalid file: expected a JSON array", "Invalid file: a JSON list was expected."],
        ["crImportNoUsernames", "No usernames found in the file", "No usernames were found in the file."],
        ["crImportParseFailed", "Failed to parse JSON: %s", "The JSON file could not be read: %s"],
        ["crImportReadFailed", "Failed to read the file", "The file could not be read."],
        ["crClearWhitelistConfirm", "Clear the entire cancel whitelist? This cannot be undone.", "Do you want to clear the entire request whitelist? This action cannot be undone."],
        ["crRecycled", "Recycled %s!", "%s was recycled."],
        ["crWaitCurrentOp", "Wait for the current operation to finish", "Wait until the current operation finishes."],
        ["crAlreadyRecycling", "Already recycling — please wait", "The recycling is already in progress."],
        ["crSelectPendingToRecycle", "Select pending accounts first (check the boxes), then click \u267B\uFE0F", "Select the pending accounts first, then click the Recycle button."],
        ["crRecycledCount", "Recycled %s/%s", "Recycled: %s of %s."],
        ["crRecycleHint", "Select pending accounts (check the boxes) to recycle them", "Select pending accounts to recycle them"],
        ["crClickToWhitelist", "Click photo to whitelist (protect)", "Click the picture to add the account to the whitelist"],
        ["crClickToUnwhitelist", "Click photo to remove from whitelist", "Click the picture to remove the account from the whitelist"],
        ["crRequested", "Requested %s", "Requested on %s"],
        ["crNoWhitelistedYet", "No whitelisted accounts yet — click a profile photo to protect it.", "The whitelist is empty. Click a profile picture to protect the account."],
        ["crCancelSettings", "Cancel settings", "Pending request settings"],
        ["crSettingsWarning1", "Modifying these settings can lead to your account being banned.", "Changing these settings may lead to restrictions on your account."],
        ["crSettingsWarning2", "Keep the delay at 3000ms+ and work in small batches. USE IT AT YOUR OWN RISK!!!!", "Keep the delay at 3000 ms or more and work in small batches. Use these settings at your own risk."],
        ["crExportedOne", "Exported 1 account successfully", "1 account was exported."],
        ["crExportedMany", "Exported %s accounts successfully", "%s accounts were exported."],
        ["crMerged", "Merged successfully! Added %s new account(s) (%s in file)", "The whitelists were merged. New accounts: %s. Accounts in the file: %s."],
        ["crReplaced", "Replaced whitelist with %s account(s)", "The whitelist was replaced. Accounts: %s."],
        ["crWhitelistCleared", "Whitelist cleared successfully", "The whitelist was cleared."],
        ["crNoAccountsToExport", "No accounts to export", "There are no accounts to export"],
        ["crExportWhitelistTitle", "Export the cancel whitelist to a JSON file", "Export the request whitelist to a JSON file"],
        ["crImportWhitelistTitle", "Import a cancel whitelist from a JSON file", "Import a request whitelist from a JSON file"],
        ["crWhitelistEmpty", "Whitelist is empty", "The whitelist is empty"],
        ["crClearWhitelistTitle", "Clear the cancel whitelist", "Clear the request whitelist"]
    ],
    es: [
        ["launchTitle", "Encuentra a quienes sigues pero no te siguen de vuelta.", "Encuentre las cuentas que no le siguen."],
        ["launchDescription", "Escanea tus seguidos de Instagram, analiza señales de riesgo, protege cuentas en lista blanca y actúa solo sobre los usuarios seleccionados.", "Escanee las cuentas que sigue, revise las señales de riesgo, proteja las cuentas de la lista blanca y actúe solo sobre las cuentas seleccionadas."],
        ["selectFirst", "Selecciona primero", "Seleccione primero"],
        ["scanNoticeBanner", "\u26A1 Obteniendo cuentas en tiempo real...", "Obteniendo cuentas en tiempo real."],
        ["goBackConfirm", "¿Deseas volver a Instagram?", "¿Desea volver a Instagram?"],
        ["copiedToClipboard", "¡Lista copiada al portapapeles!", "La lista se copió en el portapapeles."],
        ["unfollowDisabledPartialScan", "Unfollow desactivado: el escaneo no finalizó por completo.", "La opción de dejar de seguir está desactivada porque el escaneo no finalizó por completo."],
        ["scanner", "Escáner", "Escaneo"],
        ["nonFollowers", "No te siguen", "No le siguen"],
        ["followers", "Te siguen", "Le siguen"],
        ["searchPlaceholder", "Buscar usuarios...", "Buscar usuarios"],
        ["filterClearConfirm", "Cambiar los filtros borrará los usuarios seleccionados", "Cambiar los filtros borra los usuarios seleccionados."],
        ["partialScanWarning", "\u26A0\uFE0F Escaneo incompleto: se interrumpió antes de revisar todas las cuentas, por lo que pueden faltar cuentas que no te siguen. El unfollow masivo ha sido desactivado por seguridad.", "Escaneo incompleto: se interrumpió antes de revisar todas las cuentas, por lo que pueden faltar cuentas que no le siguen. La opción de dejar de seguir está desactivada para proteger su cuenta."],
        ["scanInProgressWait", "Escaneo en progreso: espera a que termine para dejar de seguir.", "Hay un escaneo en curso. Espere a que termine para dejar de seguir."],
        ["selectAtLeastOneUser", "Debes seleccionar al menos un usuario", "Seleccione al menos un usuario."],
        ["timeBetweenUnfollows", "Tiempo entre cada unfollow", "Tiempo entre cada acción de dejar de seguir"],
        ["timeToWaitAfterFiveUnfollows", "Tiempo de espera tras cinco unfollows", "Tiempo de espera tras dejar de seguir cinco cuentas"],
        ["settingsWarning1", "ADVERTENCIA: Modificar estos valores puede provocar bloqueos en tu cuenta.", "Modificar estos valores puede provocar restricciones en su cuenta."],
        ["settingsWarning2", "¡ÚSALO BAJO TU PROPIO RIESGO!", "El uso de estos ajustes es responsabilidad del usuario."],
        ["warningPrefix", "ADVERTENCIA:", "Advertencia:"],
        ["clearWhitelistConfirm", "¿Estás seguro de que deseas borrar tu lista blanca?", "¿Desea borrar su lista blanca?"],
        ["whitelistExported", "¡Lista blanca exportada correctamente!", "La lista blanca se exportó."],
        ["whitelistCleared", "¡Lista blanca borrada!", "La lista blanca se borró."],
        ["whitelistTip", "Exporta tu lista blanca para guardarla como copia de seguridad. Puedes importarla después para restaurar tus usuarios guardados.", "Exporte su lista blanca para guardarla como copia de seguridad. Después puede importarla para restaurar los usuarios guardados."],
        ["pasteWhitelistPlaceholder", "Pega nombres de usuario aquí (separados por comas, espacios o saltos de línea)...", "Pegue aquí los nombres de usuario, separados por comas, espacios o saltos de línea."],
        ["pastedUsersAdded", "¡Se añadieron %s nuevos usuarios a la lista blanca!", "Usuarios nuevos añadidos a la lista blanca: %s."],
        ["noUsers", "Sin usuarios", "La lista blanca está vacía."],
        ["invalidWhitelistFile", "Formato de archivo no válido: se esperaba una lista de usuarios", "Formato de archivo no válido: se esperaba una lista de usuarios."],
        ["invalidWhitelistUsers", "Formato de archivo no válido: faltan campos obligatorios (id, username)", "Formato de archivo no válido: faltan campos obligatorios (id, username)."],
        ["mergedWhitelist", "¡Combinado! Se añadieron %s usuarios nuevos (%s importados, %s duplicados omitidos)", "Las listas se combinaron. Usuarios nuevos: %s. Importados: %s. Duplicados omitidos: %s."],
        ["replacedWhitelist", "Lista blanca reemplazada por %s usuarios", "La lista blanca se reemplazó. Usuarios: %s."],
        ["unfollowQueue", "Cola de Unfollow", "Cola para dejar de seguir"],
        ["succeeded", "Exitosos", "Completados"],
        ["allDone", "¡TODO LISTO!", "La cola ha finalizado."],
        ["failedToUnfollow", "Error al dejar de seguir a", "No se pudo dejar de seguir a"],
        ["scanCompleted", "¡Escaneo completado!", "El escaneo ha finalizado."],
        ["scanFailedFollowing", "Error en el escaneo: no se pudo cargar la lista de seguidos de Instagram.", "El escaneo falló: no se pudo cargar desde Instagram la lista de cuentas que sigue."],
        ["scanFailedFollowers", "Error en el escaneo: no se pudo cargar la lista de seguidores de Instagram.", "El escaneo falló: no se pudo cargar desde Instagram la lista de seguidores."],
        ["scanAccountChanged", "Cambió la cuenta de Instagram. Inicia un nuevo escaneo para la cuenta actual.", "La cuenta de Instagram cambió. Inicie un nuevo escaneo para la cuenta actual."],
        ["indexingFollowersProgress", "Indexando seguidores (%s cargados)...", "Cargando seguidores. Cargados: %s."],
        ["scanningFollowingProgress", "Comprobando cuentas seguidas (%s revisadas)...", "Comprobando las cuentas que sigue. Revisadas: %s."],
        ["partialScanInterrupted", "Escaneo parcial: se revisaron %s cuentas, pero el escaneo fue interrumpido.", "Escaneo parcial: se revisaron %s cuentas antes de la interrupción."],
        ["rateLimitPause", "Enfriamiento de Instagram activo. Pausando %s segundos antes de reintentar...", "Instagram solicitó una pausa. Se reintentará en %s segundos."],
        ["sleepingSafety", "Esperando %s segundos para prevenir bloqueos temporales", "Esperando %s segundos para reducir el riesgo de un bloqueo temporal."],
        ["loadedFromCache", "¡Se cargaron %s cuentas del historial!", "Cuentas cargadas del escaneo anterior: %s."],
        ["actionBlockedWarning", "\u26A0\uFE0F Bloqueo de acción de Instagram detectado (feedback_required). La cola se detuvo para proteger tu cuenta.", "Instagram bloqueó la acción (feedback_required). La cola se detuvo para proteger su cuenta."],
        ["scanUnexpectedError", "El escaneo se detuvo por un error inesperado. Revisa la consola para más detalles.", "El escaneo se detuvo por un error inesperado. Consulte los detalles en la consola del navegador."],
        ["sessionTokenMissing", "No se encontró el token de sesión de Instagram (csrftoken). Recarga Instagram e inicia sesión de nuevo.", "No se encontró el token de sesión de Instagram (csrftoken). Recargue Instagram e inicie sesión de nuevo."],
        ["dragDropPendingJson", "Arrastra aquí tu", "Seleccione o arrastre"],
        ["noPendingRequestsFound", "No se han encontrado solicitudes pendientes en este archivo.", "No se encontraron solicitudes pendientes en este archivo."],
        ["failedToReadFile", "Error al leer el archivo", "No se pudo leer el archivo."],
        ["selectJsonFile", "Selecciona un archivo .json (pending_follow_requests.json).", "Seleccione un archivo .json (pending_follow_requests.json)."],
        ["dropJsonFile", "Suelta un archivo .json (pending_follow_requests.json).", "Suelte un archivo .json (pending_follow_requests.json)."],
        ["crStatusRunning", "Procesando…", "Procesando"],
        ["crLiveScanning", "Escaneando… %s/%s · quedan %s", "Escaneando %s de %s. Tiempo restante: %s."],
        ["crLiveCancelling", "Cancelando… %s/%s · quedan %s", "Cancelando %s de %s. Tiempo restante: %s."],
        ["crNothingToCopy", "Aún no hay nada que copiar — carga primero un archivo", "Aún no hay datos para copiar. Cargue primero un archivo."],
        ["crNothingToExport", "Aún no hay nada que exportar — carga primero un archivo", "Aún no hay datos para exportar. Cargue primero un archivo."],
        ["crCopyFailed", "No se pudo copiar al portapapeles", "No se pudo copiar la lista en el portapapeles."],
        ["crSessionExpired", "La sesión de Instagram ha caducado - vuelve a iniciar sesión y recarga la herramienta", "La sesión de Instagram ha caducado. Inicie sesión de nuevo y recargue la página."],
        ["crAccountChanged", "Cambió la cuenta de Instagram. Vuelve atrás y carga de nuevo el archivo para la cuenta actual.", "La cuenta de Instagram cambió. Vuelva atrás y cargue de nuevo el archivo para la cuenta actual."],
        ["crKeepsRefusing", "Instagram sigue rechazando las peticiones - detenido. Comprueba que has iniciado sesión, espera un rato y vuelve a intentarlo", "Instagram sigue rechazando las solicitudes y la cola se detuvo. Compruebe que la sesión está iniciada, espere y vuelva a intentarlo."],
        ["crCooldownRetry", "Enfriamiento de Instagram - reintento %s/%s", "Instagram solicitó una pausa. Intento %s de %s."],
        ["crWaitRecycle", "Espera a que termine el reciclado", "Espere a que termine el reciclado."],
        ["crNoUnverifiedLeft", "No quedan solicitudes sin verificar por escanear", "No quedan solicitudes sin verificar por escanear."],
        ["crSleepingTempBlock", "Esperando para prevenir bloqueos temporales", "Esperando para reducir el riesgo de un bloqueo temporal."],
        ["crScanStopped", "Escaneo detenido — %s escaneadas · quedan %s", "El escaneo se detuvo. Escaneadas: %s. Restantes: %s."],
        ["crPartPending", "%s pendientes", "pendientes: %s"],
        ["crPartFollowing", "%s siguiendo", "siguiendo: %s"],
        ["crPartResolved", "%s resueltas", "resueltas: %s"],
        ["crPartNotFound", "%s no encontradas", "no encontradas: %s"],
        ["crPartLeft", "quedan %s", "restantes: %s"],
        ["crScanResult", "Escaneo: %s", "Escaneo finalizado: %s."],
        ["crCsrfMissing", "No se encontró la cookie csrftoken — ¿has iniciado sesión en Instagram?", "No se encontró la cookie csrftoken. Compruebe que la sesión de Instagram está iniciada."],
        ["crSelectAccountFirst", "Selecciona al menos una cuenta (escanea para encontrar pendientes/siguiendo)", "Seleccione al menos una cuenta. Inicie un escaneo para encontrar solicitudes pendientes y cuentas seguidas."],
        ["crCoolingDown", "Enfriando para evitar un bloqueo temporal", "Esperando para reducir el riesgo de un bloqueo temporal."],
        ["crNetworkSkipped", " · %s omitidas (no se pudieron confirmar)", " Omitidas: %s (no se pudieron confirmar)."],
        ["crStoppedDone", "Detenido — %s completadas%s", "La cola se detuvo. Procesadas: %s.%s"],
        ["crDoneSummary", "Hecho: %s procesadas · %s fallidas%s", "La cola ha finalizado. Procesadas: %s. Fallidas: %s.%s"],
        ["crNotScanned", "%s no encontrada o aún sin escanear", "%s no se encontró o aún no se ha escaneado."],
        ["crRecycleRefused", "Instagram está rechazando peticiones ahora mismo - %s no se recicló, inténtalo más tarde", "Instagram está rechazando solicitudes en este momento. %s no se recicló. Inténtelo más tarde."],
        ["crCancelFailed", "No se pudo confirmar la cancelación de %s", "No se pudo confirmar la cancelación de %s."],
        ["crRefollowRefused", "Instagram está rechazando peticiones - %s cancelada pero no se volvió a seguir, marcada sin verificar", "Instagram está rechazando solicitudes. La solicitud a %s se canceló, pero no se volvió a enviar, y quedó marcada como sin verificar."],
        ["crRefollowFailed", "Cancelación correcta pero no se pudo reenviar a %s — marcada sin verificar para volver a escanear", "La solicitud se canceló, pero no se pudo volver a enviar a %s. Quedó marcada como sin verificar para un nuevo escaneo."],
        ["crRecycleAborted", "Reciclado detenido para no cancelar más solicitudes protegidas", "El reciclado se detuvo para no cancelar otras solicitudes protegidas."],
        ["crFilterClearsSelection", "Cambiar los filtros borrará las cuentas seleccionadas", "Cambiar los filtros borra las cuentas seleccionadas."],
        ["crImportNotArray", "Archivo no válido: se esperaba un array JSON", "Archivo no válido: se esperaba una lista JSON."],
        ["crImportNoUsernames", "No se encontraron usuarios en el archivo", "No se encontraron nombres de usuario en el archivo."],
        ["crImportParseFailed", "No se pudo leer el JSON: %s", "No se pudo leer el archivo JSON: %s"],
        ["crImportReadFailed", "No se pudo leer el archivo", "No se pudo leer el archivo."],
        ["crClearWhitelistConfirm", "¿Vaciar toda la lista blanca de solicitudes? No se puede deshacer.", "¿Desea vaciar toda la lista blanca de solicitudes? Esta acción no se puede deshacer."],
        ["crRecycled", "¡%s reciclada!", "%s se recicló."],
        ["crWaitCurrentOp", "Espera a que termine la operación actual", "Espere a que termine la operación actual."],
        ["crAlreadyRecycling", "Ya se está reciclando — espera, por favor", "El reciclado ya está en curso."],
        ["crSelectPendingToRecycle", "Selecciona primero cuentas pendientes (marca las casillas) y pulsa \u267B\uFE0F", "Seleccione primero las cuentas pendientes y haga clic en el botón Reciclar."],
        ["crRecycleConfirm", "¿Reciclar %s cuenta(s) pendiente(s) seleccionada(s)? Cada solicitud se cancela y se vuelve a enviar.", "¿Desea reciclar %s cuenta(s) pendiente(s) seleccionada(s)? Cada solicitud se cancela y se vuelve a enviar."],
        ["crProcessConfirm", "¿Procesar %s cuenta(s) seleccionada(s)? Las solicitudes pendientes se cancelan y las aceptadas se dejan de seguir.", "¿Desea procesar %s cuenta(s) seleccionada(s)? Las solicitudes pendientes se cancelan y las aceptadas se dejan de seguir."],
        ["crRecycledCount", "Recicladas %s/%s", "Recicladas: %s de %s."],
        ["crRecycleHint", "Selecciona cuentas pendientes (marca las casillas) para reciclarlas", "Seleccione cuentas pendientes para reciclarlas"],
        ["crClickToWhitelist", "Haz clic en la foto para añadir a la lista blanca (proteger)", "Haga clic en la foto para añadir la cuenta a la lista blanca"],
        ["crClickToUnwhitelist", "Haz clic en la foto para quitar de la lista blanca", "Haga clic en la foto para quitar la cuenta de la lista blanca"],
        ["crNoWhitelistedYet", "Aún no hay cuentas en la lista blanca — haz clic en una foto de perfil para protegerla.", "La lista blanca está vacía. Haga clic en una foto de perfil para proteger la cuenta."],
        ["crCancelSettings", "Ajustes de cancelación", "Ajustes de solicitudes pendientes"],
        ["crSettingsWarning1", "Modificar estos valores puede provocar bloqueos en tu cuenta.", "Modificar estos valores puede provocar restricciones en su cuenta."],
        ["crSettingsWarning2", "Mantén la espera en 3000ms o más y trabaja en tandas pequeñas. ¡ÚSALO BAJO TU PROPIO RIESGO!", "Mantenga la espera en 3000 ms o más y trabaje en grupos pequeños. El uso de estos ajustes es responsabilidad del usuario."],
        ["crScanBatch", "Tanda de escaneo", "Grupo de escaneo"],
        ["crExportedOne", "1 cuenta exportada correctamente", "Se exportó 1 cuenta."],
        ["crExportedMany", "%s cuentas exportadas correctamente", "Se exportaron %s cuentas."],
        ["crMerged", "¡Combinada correctamente! Se añadieron %s cuenta(s) nueva(s) (%s en el archivo)", "Las listas se combinaron. Cuentas nuevas: %s. Cuentas en el archivo: %s."],
        ["crReplaced", "Lista blanca reemplazada con %s cuenta(s)", "La lista blanca se reemplazó. Cuentas: %s."],
        ["crWhitelistCleared", "Lista blanca borrada correctamente", "La lista blanca se borró."],
        ["crExportWhitelistTitle", "Exportar la lista blanca de cancelación a un archivo JSON", "Exportar la lista blanca de solicitudes a un archivo JSON"],
        ["crImportWhitelistTitle", "Importar una lista blanca de cancelación desde un archivo JSON", "Importar una lista blanca de solicitudes desde un archivo JSON"],
        ["crClearWhitelistTitle", "Borrar la lista blanca de cancelación", "Borrar la lista blanca de solicitudes"],
        ["crWhitelistTip", "Exporta tu lista blanca para guardarla como copia de seguridad. Puedes importarla después para restaurar tus cuentas protegidas.", "Exporte su lista blanca para guardarla como copia de seguridad. Después puede importarla para restaurar las cuentas protegidas."]
    ],
    tr: [
        ["launchTitle", "Geri takip etmeyenleri bulun.", "Sizi geri takip etmeyen hesapları bulun."],
        ["selectFirst", "Önce seç", "Önce seçin"],
        ["scanNoticeBanner", "\u26A1 Hesaplar gerçek zamanlı olarak alınıyor...", "Hesaplar gerçek zamanlı olarak alınıyor."],
        ["copiedToClipboard", "Liste panoya kopyalandı!", "Liste panoya kopyalandı."],
        ["unfollowDisabledPartialScan", "Bırakma devre dışı: tarama tamamlanmadı.", "Tarama tamamlanmadığı için takipten çıkarma devre dışı."],
        ["scanner", "Tarayıcı", "Tarama"],
        ["searchPlaceholder", "Kullanıcı ara...", "Kullanıcı ara"],
        ["filterClearConfirm", "Filtreleri değiştirmek seçili kullanıcıları temizler", "Filtreleri değiştirmek seçili kullanıcıları temizler."],
        ["partialScanWarning", "\u26A0\uFE0F Eksik tarama: tüm hesaplar kontrol edilmeden kesildi, bu yüzden bazı geri takip etmeyenler eksik olabilir. Hesabınızı korumak için toplu bırakma devre dışı.", "Eksik tarama: tüm hesaplar kontrol edilmeden kesildi, bu nedenle sizi geri takip etmeyen bazı hesaplar eksik olabilir. Hesabınızı korumak için takipten çıkarma devre dışı."],
        ["unfollowCount", "Bırak (%s)", "Takipten Çıkar (%s)"],
        ["scanInProgressWait", "Tarama sürüyor: takipten çıkmak için taramanın bitmesini bekleyin.", "Tarama sürüyor. Takipten çıkarmak için taramanın bitmesini bekleyin."],
        ["selectAtLeastOneUser", "Takipten çıkarmak için en az bir kullanıcı seçmelisiniz", "Takipten çıkarmak için en az bir kullanıcı seçin."],
        ["settingsWarning1", "UYARI: Bu ayarları değiştirmek hesabınızın yasaklanmasına yol açabilir.", "Bu ayarları değiştirmek hesabınıza kısıtlama getirilmesine yol açabilir."],
        ["settingsWarning2", "RİSK TAMAMEN SİZE AİTTİR!!!!", "Bu ayarların kullanımı kullanıcının sorumluluğundadır."],
        ["warningPrefix", "UYARI:", "Uyarı:"],
        ["whitelistExported", "Beyaz liste başarıyla dışa aktarıldı!", "Beyaz liste dışa aktarıldı."],
        ["whitelistCleared", "Beyaz liste temizlendi!", "Beyaz liste temizlendi."],
        ["pasteWhitelistPlaceholder", "Kullanıcı adlarını buraya yapıştırın (virgül, boşluk veya satırla ayrılmış)...", "Kullanıcı adlarını buraya yapıştırın; virgül, boşluk veya satır sonu ile ayırın."],
        ["pastedUsersAdded", "Beyaz listeye %s yeni kullanıcı eklendi!", "Beyaz listeye eklenen yeni kullanıcı sayısı: %s."],
        ["noUsers", "Kullanıcı yok", "Beyaz liste boş."],
        ["invalidWhitelistFile", "Geçersiz dosya biçimi: kullanıcı listesi bekleniyordu", "Geçersiz dosya biçimi: kullanıcı listesi bekleniyordu."],
        ["invalidWhitelistUsers", "Geçersiz dosya biçimi: zorunlu alanlar eksik (id, username)", "Geçersiz dosya biçimi: zorunlu alanlar eksik (id, username)."],
        ["failedToReadFile", "Dosya okunamadı", "Dosya okunamadı."],
        ["mergedWhitelist", "Birleştirildi! %s yeni kullanıcı eklendi (%s içe aktarıldı, %s yinelenen atlandı)", "Listeler birleştirildi. Yeni kullanıcı: %s. İçe aktarılan: %s. Atlanan yinelenen: %s."],
        ["replacedWhitelist", "Beyaz liste %s kullanıcıyla değiştirildi", "Beyaz liste değiştirildi. Kullanıcı sayısı: %s."],
        ["allDone", "TAMAMI TAMAM!", "Kuyruk tamamlandı."],
        ["scanCompleted", "Tarama tamamlandı!", "Tarama tamamlandı."],
        ["indexingFollowersProgress", "Takipçiler dizinleniyor (%s yüklendi)...", "Takipçiler yükleniyor. Yüklenen: %s."],
        ["scanningFollowingProgress", "Takip edilen hesaplar kontrol ediliyor (%s kontrol edildi)...", "Takip edilen hesaplar kontrol ediliyor. Kontrol edilen: %s."],
        ["partialScanInterrupted", "Kısmi tarama: %s hesap kontrol edildi ancak tarama kesildi.", "Kısmi tarama: tarama kesilmeden önce %s hesap kontrol edildi."],
        ["rateLimitPause", "Instagram bekleme süresi aktif. Yeniden denemeden önce %s saniye duraklatılıyor...", "Instagram bekleme istedi. %s saniye sonra yeniden denenecek."],
        ["sleepingSafety", "Geçici engel yememek için %s saniye bekleniyor", "Geçici engel riskini azaltmak için %s saniye bekleniyor."],
        ["loadedFromCache", "Önbellekten %s hesap yüklendi!", "Önceki taramadan yüklenen hesap sayısı: %s."],
        ["actionBlockedWarning", "\u26A0\uFE0F Instagram eylem engeli algılandı (feedback_required). Hesabınızı korumak için kuyruk durduruldu.", "Instagram işlemi engelledi (feedback_required). Hesabınızı korumak için kuyruk durduruldu."],
        ["sessionTokenMissing", "Instagram oturum anahtarınız (csrftoken) bulunamadı. Instagram'ı yenileyip tekrar giriş yapın.", "Instagram oturum anahtarı (csrftoken) bulunamadı. Instagram'ı yenileyip tekrar giriş yapın."],
        ["dragDropPendingJson", "Dosyanızı sürükleyip bırakın:", "Seçin veya sürükleyin:"],
        ["crStatusRunning", "İşleniyor…", "İşleniyor"],
        ["crLiveScanning", "Taranıyor… %s/%s · kalan %s", "Taranıyor: %s / %s. Kalan süre: %s."],
        ["crLiveCancelling", "İptal ediliyor… %s/%s · kalan %s", "İptal ediliyor: %s / %s. Kalan süre: %s."],
        ["crNothingToCopy", "Henüz kopyalanacak bir şey yok — önce bir dosya yükleyin", "Henüz kopyalanacak veri yok. Önce bir dosya yükleyin."],
        ["crNothingToExport", "Henüz dışa aktarılacak bir şey yok — önce bir dosya yükleyin", "Henüz dışa aktarılacak veri yok. Önce bir dosya yükleyin."],
        ["crCopyFailed", "Panoya kopyalanamadı", "Liste panoya kopyalanamadı."],
        ["crSessionExpired", "Instagram oturumunun süresi doldu - tekrar giriş yapıp aracı yeniden yükleyin", "Instagram oturumunun süresi doldu. Tekrar giriş yapıp sayfayı yenileyin."],
        ["crKeepsRefusing", "Instagram istekleri reddetmeye devam ediyor - durduruldu. Giriş yaptığınızdan emin olun, bir süre bekleyip tekrar deneyin", "Instagram istekleri reddetmeye devam ediyor ve kuyruk durduruldu. Giriş yaptığınızdan emin olun, bekleyin ve tekrar deneyin."],
        ["crCooldownRetry", "Instagram bekleme süresi - deneme %s/%s", "Instagram bekleme istedi. Deneme: %s / %s."],
        ["crWaitRecycle", "Yenileme işleminin bitmesini bekleyin", "Yenileme işleminin bitmesini bekleyin."],
        ["crNoUnverifiedLeft", "Taranacak doğrulanmamış istek kalmadı", "Taranacak doğrulanmamış istek kalmadı."],
        ["crSleepingTempBlock", "Geçici engel yememek için bekleniyor", "Geçici engel riskini azaltmak için bekleniyor."],
        ["crScanStopped", "Tarama durduruldu — %s tarandı · %s kaldı", "Tarama durduruldu. Taranan: %s. Kalan: %s."],
        ["crPartPending", "%s beklemede", "beklemede: %s"],
        ["crPartFollowing", "%s takip ediliyor", "takip ediliyor: %s"],
        ["crPartResolved", "%s sonuçlandı", "sonuçlandı: %s"],
        ["crPartNotFound", "%s bulunamadı", "bulunamadı: %s"],
        ["crPartLeft", "%s kaldı", "kalan: %s"],
        ["crScanResult", "Tarama: %s", "Tarama tamamlandı: %s."],
        ["crCsrfMissing", "csrftoken çerezi bulunamadı — Instagram'a giriş yaptınız mı?", "csrftoken çerezi bulunamadı. Instagram'a giriş yaptığınızdan emin olun."],
        ["crSelectAccountFirst", "Önce en az bir hesap seçin (bekleyen/takip edilenleri bulmak için tarayın)", "Önce en az bir hesap seçin. Bekleyen istekleri ve takip edilen hesapları bulmak için tarama yapın."],
        ["crCoolingDown", "Geçici engelden kaçınmak için ara veriliyor", "Geçici engel riskini azaltmak için bekleniyor."],
        ["crNetworkSkipped", " · %s atlandı (doğrulanamadı)", " Atlanan: %s (doğrulanamadı)."],
        ["crStoppedDone", "Durduruldu — %s tamamlandı%s", "Kuyruk durduruldu. İşlenen: %s.%s"],
        ["crDoneSummary", "Bitti: %s işlendi · %s başarısız%s", "Kuyruk tamamlandı. İşlenen: %s. Başarısız: %s.%s"],
        ["crNotScanned", "%s bulunamadı veya henüz taranmadı", "%s bulunamadı veya henüz taranmadı."],
        ["crRecycleRefused", "Instagram şu anda istekleri reddediyor - %s yenilenmedi, daha sonra tekrar deneyin", "Instagram şu anda istekleri reddediyor. %s yenilenmedi. Daha sonra tekrar deneyin."],
        ["crCancelFailed", "%s için iptal doğrulanamadı", "%s için iptal doğrulanamadı."],
        ["crRefollowRefused", "Instagram istekleri reddediyor - %s iptal edildi ancak yeniden istek gönderilmedi, doğrulanmadı olarak işaretlendi", "Instagram istekleri reddediyor. %s için istek iptal edildi ancak yeniden gönderilmedi ve doğrulanmadı olarak işaretlendi."],
        ["crRefollowFailed", "İptal başarılı ancak %s için istek yeniden gönderilemedi — yeniden taranmak üzere doğrulanmadı olarak işaretlendi", "İstek iptal edildi ancak %s için yeniden gönderilemedi. Yeniden taranmak üzere doğrulanmadı olarak işaretlendi."],
        ["crRecycleAborted", "Daha fazla korumalı istek iptal edilmesin diye yenileme durduruldu", "Başka korumalı isteklerin iptal edilmemesi için yenileme durduruldu."],
        ["crFilterClearsSelection", "Filtreleri değiştirmek seçili hesapları temizler", "Filtreleri değiştirmek seçili hesapları temizler."],
        ["crImportNotArray", "Geçersiz dosya: JSON dizisi bekleniyordu", "Geçersiz dosya: JSON listesi bekleniyordu."],
        ["crImportNoUsernames", "Dosyada kullanıcı adı bulunamadı", "Dosyada kullanıcı adı bulunamadı."],
        ["crImportParseFailed", "JSON okunamadı: %s", "JSON dosyası okunamadı: %s"],
        ["crImportReadFailed", "Dosya okunamadı", "Dosya okunamadı."],
        ["crRecycled", "%s yenilendi!", "%s yenilendi."],
        ["crWaitCurrentOp", "Geçerli işlemin bitmesini bekleyin", "Geçerli işlemin bitmesini bekleyin."],
        ["crAlreadyRecycling", "Zaten yenileniyor — lütfen bekleyin", "Yenileme işlemi zaten sürüyor."],
        ["crSelectPendingToRecycle", "Önce bekleyen hesapları seçin (kutuları işaretleyin), ardından \u267B\uFE0F düğmesine basın", "Önce bekleyen hesapları seçin, ardından Yenile düğmesine tıklayın."],
        ["crRecycledCount", "Yenilenen: %s/%s", "Yenilenen: %s / %s."],
        ["crRecycleHint", "Yenilemek için bekleyen hesapları seçin (kutuları işaretleyin)", "Yenilemek için bekleyen hesapları seçin"],
        ["crClickToWhitelist", "Beyaz listeye eklemek (korumak) için fotoğrafa tıklayın", "Hesabı beyaz listeye eklemek için fotoğrafa tıklayın"],
        ["crClickToUnwhitelist", "Beyaz listeden çıkarmak için fotoğrafa tıklayın", "Hesabı beyaz listeden çıkarmak için fotoğrafa tıklayın"],
        ["crNoWhitelistedYet", "Beyaz listede henüz hesap yok — korumak için bir profil fotoğrafına tıklayın.", "Beyaz liste boş. Hesabı korumak için bir profil fotoğrafına tıklayın."],
        ["crCancelSettings", "İptal ayarları", "Bekleyen istek ayarları"],
        ["crCancelUnfollow", "İptal Et / Takipten Çık (%s)", "İptal Et / Takipten Çıkar (%s)"],
        ["crSettingsWarning1", "Bu ayarları değiştirmek hesabınızın yasaklanmasına yol açabilir.", "Bu ayarları değiştirmek hesabınıza kısıtlama getirilmesine yol açabilir."],
        ["crSettingsWarning2", "Beklemeyi 3000 ms veya üzerinde tutun ve küçük gruplarla çalışın. RİSK TAMAMEN SİZE AİTTİR!!!!", "Beklemeyi 3000 ms veya üzerinde tutun ve küçük gruplarla çalışın. Bu ayarların kullanımı kullanıcının sorumluluğundadır."],
        ["crExportedOne", "1 hesap başarıyla dışa aktarıldı", "1 hesap dışa aktarıldı."],
        ["crExportedMany", "%s hesap başarıyla dışa aktarıldı", "%s hesap dışa aktarıldı."],
        ["crMerged", "Başarıyla birleştirildi! %s yeni hesap eklendi (dosyada %s)", "Listeler birleştirildi. Yeni hesap: %s. Dosyadaki hesap: %s."],
        ["crReplaced", "Beyaz liste %s hesapla değiştirildi", "Beyaz liste değiştirildi. Hesap sayısı: %s."],
        ["crWhitelistCleared", "Beyaz liste başarıyla temizlendi", "Beyaz liste temizlendi."]
    ]
};
// Textos novos, usados pelos ícones e pela faixa. Entram antes do primeiro texto de cada idioma.
const TEXTOS_NOVOS = {
    en: ["Local account audit", {
        rgBanner: "Identify who does not follow you back",
        rgTags: "Protected whitelist|Daily limit|Data in the browser",
        crRecycle: "Recycle",
        crCalculating: "calculating",
        rgMarkPage: "Select page",
        rgMarkAll: "Select all",
        rgPrivate: "Private"
    }],
    es: ["Auditoría local de cuenta", {
        rgBanner: "Identifique quién no le sigue",
        rgTags: "Lista blanca protegida|Límite diario|Datos en el navegador",
        crRecycle: "Reciclar",
        crCalculating: "calculando",
        rgMarkPage: "Seleccionar página",
        rgMarkAll: "Seleccionar todos",
        rgPrivate: "Privada"
    }],
    tr: ["Yerel hesap denetimi", {
        rgBanner: "Geri takip etmeyenleri belirleyin",
        rgTags: "Korumalı beyaz liste|Günlük sınır|Veriler tarayıcıda",
        crRecycle: "Yenile",
        crCalculating: "hesaplanıyor",
        rgMarkPage: "Sayfayı seç",
        rgMarkAll: "Tümünü seç",
        rgPrivate: "Gizli"
    }]
};
const AJUSTES_DE_TEXTO = [
    ...Object.entries(TEXTOS_DO_APP).flatMap(([idioma, textos]) => textos.map(([chave, original, novo]) => ({
        nome: `texto ${idioma}.${chave}`,
        de: `${chave}:${JSON.stringify(original)}`,
        para: `${chave}:${JSON.stringify(novo)}`
    }))),
    ...Object.entries(TEXTOS_NOVOS).map(([idioma, [primeiro, novos]]) => ({
        nome: `textos novos em ${idioma}`,
        de: `localAccountAudit:${JSON.stringify(primeiro)}`,
        para: `${Object.entries(novos).map(([chave, texto]) => `${chave}:${JSON.stringify(texto)}`).join(",")},localAccountAudit:${JSON.stringify(primeiro)}`
    }))
];

// Títulos e números que o CSS original põe em fonte serifada passam a herdar a fonte do app (.iu): [nome, âncora até a fonte, estilo a mais].
const FONTE_SERIFADA = 'font-family:Georgia,"Times New Roman",serif';
const AJUSTES_DE_FONTE = [
    ["nome no cabeçalho", ".iu .app-header .logo-text{align-items:flex-start;"],
    // O espaçamento menor mantém o título em duas linhas a 360 px.
    ["título da tela inicial", ".iu .launch-copy h1{margin:0;max-width:42rem;", ";letter-spacing:-.03em"],
    ["números da tela inicial", ".iu .signal-card strong{"],
    ["números dos painéis", ".iu .panel-heading strong{color:var(--amber);"],
    ["letras e meses dos grupos", ".iu .results-container .alphabet-character{margin:1.1rem 1.25rem .45rem;padding:0 0 .3rem;border-bottom:1px solid var(--line);color:var(--amber);"],
    ["títulos das configurações", ".settings-module .module-header h3,.whitelist-header h4{color:var(--text);"]
].map(([nome, ancora, extra = ""]) => ({ nome: `fonte sem serifa: ${nome}`, de: ancora + FONTE_SERIFADA, para: `${ancora}font-family:inherit${extra}` }));

// Até 980 px, o cabeçalho cresce com as linhas de botões e ocupa o próprio espaço, e o conteúdo começa logo abaixo dele.
// A classe repetida vence as regras da faixa de aviso. Na tela inicial ele continua fixo, porque o espaço dele já está reservado.
const CABECALHO_ESTREITO = "@media(max-width: 980px){html .iu .app-header-content{height:auto;padding-block:.6rem}"
    + ".iu .app-header.app-header~.workspace-layout .app-sidebar{padding-top:1rem !important}"
    + ".iu .app-header.app-header~.workspace-layout :is(.results-container,.unfollow-log-container){padding-top:0 !important}}"
    + "@media(min-width: 621px) and (max-width: 980px){html .iu:not(:has(.launch-screen)) .app-header{position:sticky}}"
    // Em tela de celular, a busca ocupa uma linha e as caixas Página e Todos dividem a seguinte.
    + "@media(max-width: 620px){.iu .toolbar-search{flex-wrap:wrap}.iu .app-header .search-bar{flex:1 1 100%}.iu .toolbar-search .select-toggle{flex:1;justify-content:center}}";
// De 981 a 1260 px, os controles não cabem em uma linha: a busca e as caixas descem para a segunda.
// O cabeçalho continua fixo, e a barra lateral, a lista e as abas reservam a altura dele, com e sem a faixa de aviso.
const CABECALHO_MEDIO = "@media(min-width: 981px) and (max-width: 1260px){.iu{--rg-cabecalho:calc(7.25rem + 1px)}"
    + ".iu:is(.has-scan-warning,:has(.cr-has-banner)){--rg-cabecalho:calc(7.25rem + 29px)}"
    + "html .iu:not(:has(.launch-screen)) .app-header{height:auto}"
    + "html .iu:not(:has(.launch-screen)) .app-header-content{height:7.25rem;flex-wrap:wrap;align-content:center;row-gap:.6rem}"
    + ".iu:not(:has(.launch-screen)) .toolbar-search{width:100%;margin-left:0}"
    + ".iu:not(:has(.launch-screen)) .app-header .search-bar{flex:1;width:auto;min-width:0}"
    + ".iu .app-header.app-header~.workspace-layout .app-sidebar{padding-top:calc(var(--rg-cabecalho) + 1rem) !important}"
    + ".iu .app-header.app-header~.workspace-layout :is(.results-container,.unfollow-log-container){padding-top:var(--rg-cabecalho) !important}"
    + ".iu .app-header.app-header~.workspace-layout .tabs-container{top:var(--rg-cabecalho) !important}}";
// Até 480 px, o nome quebra de linha, as etiquetas descem para baixo dele e a caixa de seleção fica sempre dentro da linha.
const LISTA_NO_CELULAR = "@media(max-width: 480px){html .iu .tabs-container .tab{min-width:0;font-size:1.15rem}"
    + ".iu .result-item>.grow{min-width:0;flex-wrap:wrap}"
    + ".iu .result-item .avatar-container{flex:none}"
    + ".iu .result-item .grow>.column{flex:1;min-width:calc(100% - 75px - 1.5rem);margin:.5rem .75rem;overflow-wrap:anywhere}"
    + ".iu .result-item .grow>.column+*{margin-left:calc(75px + .75rem);justify-content:flex-start}"
    + ".iu .result-item .account-checkbox{flex:none}"
    + ".iu .unfollow-log-container{overflow-wrap:anywhere}}";
const FIM_DO_CSS = ".iu .launch-actions .launch-note{align-self:center}";
const AJUSTES_DO_CABECALHO = [
    { nome: "cabeçalho em janela estreita", de: FIM_DO_CSS, para: FIM_DO_CSS + CABECALHO_ESTREITO + CABECALHO_MEDIO + LISTA_NO_CELULAR },
    // Com a borda do cabeçalho, a faixa soma os 28 px que o CSS original reserva para ela.
    { nome: "altura da faixa de aviso", de: ".iu .scan-warning-banner{width:100%;min-height:32px;", para: ".iu .scan-warning-banner{width:100%;min-height:27px;" }
];

// Forma comum: { nome, de, para }. Para trocar um trecho longo: { nome, inicio, fim, sha256, para }.
export const AJUSTES = [
    // 1. Whitelist
    {
        nome: "proteger tira a conta da seleção",
        de: "(0,s.saveWhitelist)(o),i(r(r({},n),{whitelistedResults:o}))",
        para: "(0,s.saveWhitelist)(o),i(r(r({},n),{whitelistedResults:o,selectedResults:n.selectedResults.filter((function(t){return t.id!==e.id}))}))"
    },
    {
        nome: "whitelist alterada nas configurações tira as contas da seleção",
        de: '(0,k.saveWhitelist)(e),"scanning"===n.status&&r(a(a({},n),{whitelistedResults:e}))',
        para: '(0,k.saveWhitelist)(e),"scanning"===n.status&&r(a(a({},n),{whitelistedResults:e,selectedResults:"non_whitelisted"===n.currentTab?rgApp.semProtegidas(n.selectedResults,e):n.selectedResults}))'
    },
    {
        nome: "leitura da whitelist que não foi gravada",
        de: "t.loadWhitelist=function(){try{",
        para: "t.loadWhitelist=function(){try{if(rgApp.whitelistEmMemoria())return rgApp.whitelistEmMemoria();"
    },
    {
        nome: "aviso quando a whitelist não grava",
        de: 'localStorage.setItem(a.WHITELISTED_RESULTS_STORAGE_KEY,JSON.stringify(e))}catch(e){console.warn("Could not save whitelist to storage:",e)}',
        para: 'localStorage.setItem(a.WHITELISTED_RESULTS_STORAGE_KEY,JSON.stringify(e)),rgApp.whitelistGravada()}catch(t){console.warn("Could not save whitelist to storage:",t),rgApp.whitelistNaoGravou(e)}'
    },
    {
        nome: "aviso quando a whitelist de pedidos não grava",
        de: "localStorage.setItem(o.CANCEL_WHITELIST_STORAGE_KEY,JSON.stringify(t))",
        para: "try{localStorage.setItem(o.CANCEL_WHITELIST_STORAGE_KEY,JSON.stringify(t))}catch(e){rgApp.whitelistNaoGravou()}"
    },
    // 2. Varredura incompleta
    {
        nome: "conferência de cada página da varredura",
        de: "return[4,d(t,a,W.current.usersPerSearchCycle)]",
        para: "return[4,d(t,a,W.current.usersPerSearchCycle).then((function(e){return rgApp.conferirPagina(t,e,a,v)}))]"
    },
    {
        nome: "motivo da falha em seguidores",
        de: '(0,x.t)(U.current,"scanFailedFollowers")',
        para: 'rgApp.comMotivo(U.current,(0,x.t)(U.current,"scanFailedFollowers"))'
    },
    {
        nome: "motivo da varredura parcial",
        de: '(0,x.t)(U.current,"partialScanInterrupted",h)',
        para: 'rgApp.comMotivo(U.current,(0,x.t)(U.current,"partialScanInterrupted",h))'
    },
    {
        nome: "falha em seguindo marca a varredura como incompleta",
        de: 'a(a({},e),{isScanningActive:!1}):e})),l({show:!0,text:(0,x.t)(U.current,"scanFailedFollowing")})',
        para: 'a(a({},e),{isScanningActive:!1,scanIncomplete:!0}):e})),l({show:!0,text:rgApp.comMotivo(U.current,(0,x.t)(U.current,"scanFailedFollowing"))})'
    },
    {
        nome: "motivo na faixa de varredura incompleta",
        de: '(0,c.t)(g,"partialScanWarning")',
        para: 'rgApp.comMotivo(g,(0,c.t)(g,"partialScanWarning"))'
    },
    // 3. Lote: confirmação, botão Parar e saída
    {
        nome: "confirmação com a quantidade",
        de: 'confirm((0,c.t)(g,"unfollowConfirm"))&&i(',
        para: "rgApp.confirmar(n,g,s)&&i("
    },
    {
        nome: "lote começa sem estado do anterior",
        de: '{status:"unfollowing",percentage:0,unfollowLog:[],',
        para: '{status:"unfollowing",percentage:0,unfollowLog:[],aborted:void 0,rgTexto:void 0,rgFim:!1,rgParando:!1,'
    },
    {
        nome: "logotipo sai do lote em andamento",
        de: "onClick:function(){if(!r)switch(i.status){",
        para: 'onClick:function(){if(!r||"unfollowing"===i.status)switch(i.status){'
    },
    {
        nome: "botão Parar e mensagem do fim do lote",
        de: 'a.default.createElement("article",{className:"unfollow-log-container"},t.aborted&&a.default.createElement("div",{className:"fs-large p-medium clr-red",role:"alert"},(0,o.t)(r,"sessionMissing"===t.aborted?"sessionTokenMissing":"actionBlockedWarning")),t.unfollowLog.length===t.selectedResults.length&&',
        para: 'a.default.createElement("article",{className:"unfollow-log-container"},!t.aborted&&!t.rgFim&&a.default.createElement("div",{style:{position:"fixed",top:"clamp(.25rem,(100vw - 768px)*9,5rem)",right:"1.25rem",zIndex:11}},a.default.createElement("button",{type:"button",className:"unfollow rg-parar",style:{width:"auto",minWidth:"9rem",minHeight:"44px"},disabled:Boolean(t.rgParando),onClick:rgApp.parar},rgApp.icone(a.default,"stop"),rgApp.txt(r,t.rgParando?"parando":"parar"))),t.aborted&&a.default.createElement("div",{className:"fs-large p-medium clr-red",role:"alert"},rgApp.icone(a.default,"alert"),t.rgTexto),t.rgFim&&!t.aborted&&'
    },
    // 3, 4, 5 e 7. A fila inteira passa para rgApp.iniciarLote; o estado do app vai para o script base.
    {
        nome: "fila de unfollow",
        inicio: "(0,d.useEffect)((function(){s(e,void 0,void 0,(function(){var e,t,i,o,s,d,f;",
        fim: 'case 3:return s++,[3,1];case 4:return[2]}}))}))}),[n.status])',
        sha256: "f6e6bde1a1ed6b93804a095197d1b3aad9fb833d2c0e12ef4ebf821dc96859c5",
        para: '(rgApp.ligar(l,U),(0,d.useLayoutEffect)((function(){rgApp.fase(n)}),[rgApp.faseDe(n),n.status]),(0,d.useEffect)((function(){if("unfollowing"===n.status&&!T)return rgApp.iniciarLote({estado:n,set:r,toast:l,tempos:W,idioma:U,util:v,dados:k,textos:x})}),[n.status]))'
    },
    // 4. Respostas do unfollow que param o lote
    {
        nome: "401, 403 e verificação param o lote",
        de: 'detail:"HTTP ".concat(i.status,": ").concat(c.trim())}]:!i.ok||null===s',
        para: 'detail:"HTTP ".concat(i.status,": ").concat(c.trim())}]:rgApp.recusa(i,c,o)?[2,{outcome:rgApp.recusa(i,c,o),detail:"HTTP ".concat(i.status,": ").concat(c.trim())}]:!i.ok||null===s'
    },
    {
        nome: "página sem os dados da sessão para o lote",
        de: '{outcome:"failed",detail:"could not find the fb_dtsg/lsd session tokens on the page"}',
        para: '{outcome:"session",detail:"could not find the fb_dtsg/lsd session tokens on the page"}'
    },
    // 5. Espera depois de bloqueio
    {
        nome: "uma espera menor não substitui a maior",
        de: "t.setBlockedUntil=function(e){try{",
        para: "t.setBlockedUntil=function(e){e=Math.max(e,t.getBlockedUntil());try{"
    },
    {
        nome: "espera em horas ao iniciar a varredura",
        de: '(0,x.t)(L,"rateLimitPause",Math.ceil((t-Date.now())/1e3))',
        para: 'rgApp.txt(L,"espera",rgApp.duracao(t-Date.now()))'
    },
    // Última varredura salva: só vale com a marca de varredura completa
    {
        nome: "varredura incompleta não vai para o cache",
        de: "((w=b)||f.length>0)&&(",
        para: "(w=b)&&("
    },
    {
        nome: "marca de varredura completa no cache",
        de: "localStorage.setItem(a.LAST_SCAN_RESULTS_STORAGE_KEY+n,JSON.stringify(e)),localStorage.setItem(a.LAST_SCAN_TIMESTAMP_STORAGE_KEY+n,String(Date.now()))",
        para: "rgApp.salvarVarredura(a.LAST_SCAN_RESULTS_STORAGE_KEY+n,a.LAST_SCAN_TIMESTAMP_STORAGE_KEY+n,e,n)"
    },
    {
        nome: "cache sem a marca é ignorado",
        de: "if(!t||!n)return null;var r=JSON.parse(t);",
        para: "if(!rgApp.varreduraValida(t,n,e))return null;var r=JSON.parse(t);"
    },
    {
        nome: "aviso de cache ignorado na tela inicial",
        de: '(0,i.t)(n,"loadCachedScan",r.results.length)),',
        para: '(0,i.t)(n,"loadCachedScan",r.results.length)),!(r&&r.results.length>0)&&rgApp.cacheRecusado()&&a.default.createElement("p",{className:"rg-cache-recusado",role:"status",style:{flexBasis:"100%",margin:0}},rgApp.icone(a.default,"alert"),rgApp.txt(n,"cacheRecusado")),'
    },
    // Tela de pedidos pendentes: fase para o script base e parada no primeiro bloqueio
    {
        nome: "fase da tela de pedidos",
        de: "var Ye=o.current,Ve=",
        para: '(0,d.useLayoutEffect)((function(){rgApp.fasePedidos({rodando:W||xe?"unfollowing":j?"scanning":"",falhou:Boolean(Z.current),parado:I.current,parar:ct})}),[W,xe,j]);var rgPedidos={dados:p,lista:m,util:f,idioma:r,parado:function(){return I.current},protegida:ve},Ye=o.current,Ve='
    },
    {
        nome: "bloqueio ao conferir a conta para a fila de pedidos",
        de: '"RATE_LIMIT"!==_?[3,9]:(a.status=d,[4,bt(a.username)])',
        para: '"RATE_LIMIT"!==_?[3,9]:(a.status=d,ht(),mt(rgApp.txt(r,"bloqueado")),[2,(p=n,"break")])'
    },
    {
        nome: "bloqueio e conferência final ao cancelar para a fila de pedidos",
        de: '"RATE_LIMIT"!==v?[3,22]:(a.status=d,[4,bt(a.username)])',
        para: 'v&&v.motivo?"parado"===v.motivo?(a.status=d,[2,(p=n,"break")]):"protegida"===v.motivo?(a.status="skipped",i(),[2,(p=n,"continue")]):"resolvida"===v.motivo?(h="resolved",[3,14]):"mantida"===v.motivo?(a.rgMantida=!0,Se(v.texto,"warning"),h="resolved",[3,14]):(a.status=v.status,mt(v.texto),[2,(p=n,"break")]):"RATE_LIMIT"!==v?[3,22]:(a.status="unverified",a.checked=!1,ht(),mt(rgApp.txt(r,"bloqueado")),[2,(p=n,"break")])'
    },
    {
        nome: "bloqueio e conferência final ao reciclar",
        de: '"RATE_LIMIT"===a?(ht(),',
        para: 'a&&a.motivo?"naoPendente"===a.motivo?(n.status=a.status,n.checked="unverified"!==a.status,n.selected=!1,R(),Se(a.texto,"warning"),[2,!1]):(a.texto&&mt(a.texto),[2,"abort"]):"RATE_LIMIT"===a?(n.status="unverified",n.checked=!1,R(),ht(),'
    },
    {
        nome: "bloqueio nos pedidos espera 24 horas",
        de: "ht=function(){return(0,p.setBlockedUntil)(Date.now()+h.BLOCKED_COOLDOWN_MS)}",
        para: "ht=function(){return(0,p.setBlockedUntil)(Date.now()+864e5)}"
    },
    {
        nome: "leitura dos pedidos mantém a espera original",
        de: '(ht(),mt((0,E.t)(r,"crKeepsRefusing")))',
        para: '((0,p.setBlockedUntil)(Date.now()+h.BLOCKED_COOLDOWN_MS),mt((0,E.t)(r,"crKeepsRefusing")))'
    },
    {
        nome: "espera em horas nos pedidos",
        de: '(0,E.t)(r,"crBlockedWait",Math.ceil((e-Date.now())/6e4))',
        para: 'rgApp.txt(r,"espera",rgApp.duracao(e-Date.now()))'
    },
    {
        nome: "403 e verificação nos envios de pedidos",
        de: "(f=p(u,d))?[2,f]",
        para: "(f=rgApp.recusaPedido(u,d,p(u,d)))?[2,f]"
    },
    {
        nome: "página sem os dados da sessão para os pedidos",
        de: 'session tokens on the page"),[2,null])',
        para: 'session tokens on the page"),[2,"AUTH"])'
    },
    {
        nome: "bloqueio na conferência do cancelamento",
        de: '"resolved"===u.relationship,null!==u||"following"!==l?',
        para: '"resolved"===u.relationship,"string"==typeof u?[2,u]:null!==u||"following"!==l?'
    },
    // Tela de pedidos pendentes: as proteções do lote de unfollow (limite, trava, whitelist e espera)
    {
        nome: "conferência final antes de cancelar ou deixar de seguir",
        de: '[4,x("destroy",e,i,o)]',
        para: '[4,rgApp.enviarPedido({conta:{id:e,username:n},relacao:l,conferir:function(){return k(e)},enviar:function(){return x("destroy",e,i,o)},contexto:rgContexto})]'
    },
    {
        nome: "cancelamento recebe o contexto da fila",
        de: "t.cancelFollowRequest=function(e,n,i,o,l){",
        para: "t.cancelFollowRequest=function(e,n,i,o,l,rgContexto){"
    },
    {
        nome: "cancelamento devolve o motivo de não enviar",
        de: '"RATE_LIMIT"===r||"AUTH"===r?[2,r]:!0===(null==(c=',
        para: '"RATE_LIMIT"===r||"AUTH"===r||r.motivo?[2,r]:!0===(null==(c='
    },
    {
        nome: "fila de pedidos passa o contexto",
        de: "(0,m.cancelFollowRequest)(a.id,a.username,e,l.current,h)",
        para: '(0,m.cancelFollowRequest)(a.id,a.username,e,l.current,h,Object.assign({conferido:"pending"===_},rgPedidos))'
    },
    {
        nome: "reciclar passa o contexto",
        de: '(0,m.cancelFollowRequest)(n.id,n.username,t,l.current,"pending")',
        para: '(0,m.cancelFollowRequest)(n.id,n.username,t,l.current,"pending",Object.assign({reciclar:!0},rgPedidos))'
    },
    {
        nome: "confirmação dos pedidos mostra o limite",
        de: 'confirm((0,E.t)(r,"crProcessConfirm",t.length))',
        para: 'confirm((0,E.t)(r,"crProcessConfirm",t.length)+rgApp.avisoAceitas(r))'
    },
    {
        nome: "início da trava na fila de pedidos",
        de: "onClick:W||xe?ct:function(){return s(",
        para: "onClick:W||xe?ct:function(){return rgApp.comTrava(r,Se,(function(){return s("
    },
    {
        nome: "fim da trava na fila de pedidos",
        de: "},disabled:j},W||xe?",
        para: "}))},disabled:j},W||xe?"
    },
    {
        nome: "início da trava ao reciclar",
        de: 'concat(xe?" is-running":""),onClick:function(){return s(',
        para: 'concat(xe?" is-running":""),onClick:function(){return rgApp.comTrava(r,Se,(function(){return s('
    },
    {
        nome: "fim da trava ao reciclar",
        de: "},disabled:Ge,title:Ke>0?",
        para: "}))},disabled:Ge,title:Ke>0?"
    },
    // Antes de deixar de seguir, cada conta é consultada: quem segue o usuário é mantido
    {
        nome: "conta mantida na fila de pedidos",
        de: 'a.status="accepted",a.selected=!1,i(),[4,g()]',
        para: 'a.status=a.rgMantida?"skipped":"accepted",a.rgMantida=!1,a.selected=!1,i(),[4,g()]'
    },
    {
        nome: "resumo da fila de pedidos",
        de: 'w=u>0?(0,E.t)(r,"crNetworkSkipped",u):""',
        para: 'w=(u>0?(0,E.t)(r,"crNetworkSkipped",u):"")+rgApp.resumoMantidas(r)'
    },
    {
        nome: "conta mantida no registro da fila",
        de: 'return e.unfollowedSuccessfully?a.default.createElement',
        para: 'return e.rgPulada?rgApp.mantidaNoRegistro(a.default,r,e,n+1+"/"+t.selectedResults.length):e.unfollowedSuccessfully?a.default.createElement'
    },
    {
        nome: "resumo da fila",
        de: '(0,o.t)(r,"allDone")',
        para: 'rgApp.resumo(r,t.unfollowLog)'
    },
    // Idiomas: português no app, menu suspenso e a mesma escolha no painel
    {
        nome: "textos em português",
        de: "t.translations={en:{",
        para: `t.translations={pt:${JSON.stringify(TEXTOS_PT)},en:{`
    },
    {
        nome: "idioma inicial",
        de: 'if("en"===e||"es"===e||"tr"===e)return e;if("undefined"!=typeof navigator&&navigator.language){var n=navigator.language.toLowerCase();if(n.startsWith("tr"))return"tr";if(n.startsWith("es"))return"es"}',
        para: "return rgApp.idiomaInicial(e)"
    },
    {
        nome: "troca de idioma avisa o script base",
        de: 'q=function(e){O(e),(0,x.saveLanguage)(e)}',
        para: 'q=function(e){O(e),(0,x.saveLanguage)(e),rgApp.idiomaMudou(e)}'
    },
    {
        nome: "português nas configurações do app",
        de: 'l.default.createElement("option",{value:"tr",style:{background:"#222"}},"Türkçe (TR)")',
        para: 'l.default.createElement("option",{value:"tr",style:{background:"#222"}},"Türkçe (TR)"),l.default.createElement("option",{value:"pt",style:{background:"#222"}},"Português (Brasil)")'
    },
    {
        nome: "meses em português",
        de: '"tr"===t?"tr-TR":"en-US"',
        para: '"tr"===t?"tr-TR":"pt"===t?"pt-BR":"en-US"'
    },
    {
        nome: "dica de marcar página (verificação)",
        de: 'createElement("input",{title:(0,m.t)(v,"selectPage")',
        para: 'createElement("input",{title:(0,m.t)(v,"rgMarkPage")'
    },
    {
        nome: "dica de marcar todos (verificação)",
        de: 'createElement("input",{title:(0,m.t)(v,"selectAll")',
        para: 'createElement("input",{title:(0,m.t)(v,"rgMarkAll")'
    },
    {
        nome: "dica de marcar página (pedidos)",
        de: 'createElement("input",{title:(0,E.t)(r,"selectPage")',
        para: 'createElement("input",{title:(0,E.t)(r,"rgMarkPage")'
    },
    {
        nome: "dica de marcar todos (pedidos)",
        de: 'createElement("input",{title:(0,E.t)(r,"selectAll")',
        para: 'createElement("input",{title:(0,E.t)(r,"rgMarkAll")'
    },
    {
        nome: "selo de conta privada no singular",
        de: 'className:"private-indicator"},(0,c.t)(g,"private")',
        para: 'className:"private-indicator"},(0,c.t)(g,"rgPrivate")'
    },
    // Avisos e pausas de segurança
    {
        nome: "pausa da varredura no status do painel",
        de: 'text:(0,x.t)(U.current,"sleepingSafety",Math.round(e/1e3))',
        para: 'text:rgApp.pausar((0,x.t)(U.current,"sleepingSafety",Math.round(e/1e3)))'
    },
    {
        nome: "fim da pausa da varredura",
        de: 'case 6:return l({show:!1}),[2]',
        para: 'case 6:return rgApp.pausar(""),l({show:!1}),[2]'
    },
    {
        nome: "pausa dos pedidos no status do painel",
        de: 't&&Se("".concat(t," (")',
        para: 't&&rgApp.pausar(t)&&Se("".concat(t," (")'
    },
    {
        nome: "fim da pausa dos pedidos",
        de: 'case 6:return t&&(L.current=!1),[2]',
        para: 'case 6:return t&&(rgApp.pausar(""),L.current=!1),[2]'
    },
    {
        nome: "aviso dos pedidos usa o tempo comum",
        de: 'if(ye.show){var e=setTimeout((function(){return Ee({show:!1})}),4e3);return function(){return clearTimeout(e)}}',
        para: ""
    },
    // Ícones: todo símbolo de texto e SVG fora do padrão dá lugar aos desenhos do script base (rgSvg)
    {
        nome: "menu de idiomas na verificação",
        inicio: 's.default.createElement("button",{className:"copy-list",type:"button",title:(0,m.t)(v,"en"===v?',
        fim: '"\uD83C\uDF10 ",v.toUpperCase())',
        sha256: "4462ef7182b0e9b6151a42403193474abed8864e58e027e53106857102415ed1",
        para: 'rgApp.menuIdioma(s.default,v,w)'
    },

    {
        nome: "menu de idiomas nos pedidos",
        inicio: 'd.default.createElement("button",{className:"copy-list",type:"button",title:(0,E.t)(r,"en"===r?',
        fim: '"\uD83C\uDF10 ",r.toUpperCase())',
        sha256: "c7fee07538b20f09edf8fb39770232a6255f721de9b2edd2607496ce9bd82473",
        para: 'rgApp.menuIdioma(d.default,r,i)'
    },

    {
        nome: "nome acessível das configurações na verificação",
        de: 'className:"icon-button",type:"button",title:(0,m.t)(v,"settings")',
        para: 'className:"icon-button",type:"button",title:(0,m.t)(v,"settings"),"aria-label":(0,m.t)(v,"settings")'
    },
    {
        nome: "nome acessível das configurações nos pedidos",
        de: 'className:"icon-button",type:"button",title:(0,E.t)(r,"settings")',
        para: 'className:"icon-button",type:"button",title:(0,E.t)(r,"settings"),"aria-label":(0,E.t)(r,"settings")'
    },
    {
        nome: "ícone do contador da whitelist na verificação",
        de: '"\u2605 ",n.whitelistedResults.length',
        para: 'rgApp.icone(o.default,"star",14),n.whitelistedResults.length'
    },
    {
        nome: "ícone do contador da whitelist nos pedidos",
        de: '"\u2605 ",Ve.whitelisted',
        para: 'rgApp.icone(d.default,"star",14),Ve.whitelisted'
    },
    {
        nome: "selo de verificado na verificação",
        de: 'e.is_verified&&o.default.createElement("div",{className:"verified-badge"},"\u2714")',
        para: 'e.is_verified&&o.default.createElement("div",{className:"verified-badge",role:"img","aria-label":(0,c.t)(g,"verified"),title:(0,c.t)(g,"verified")},rgApp.icone(o.default,"checkCircle",16,!0))'
    },
    {
        nome: "selo de verificado nos pedidos",
        de: 'n.isVerified&&d.default.createElement("div",{className:"verified-badge"},"\u2714")',
        para: 'n.isVerified&&d.default.createElement("div",{className:"verified-badge",role:"img","aria-label":(0,E.t)(r,"verified"),title:(0,E.t)(r,"verified")},rgApp.icone(d.default,"checkCircle",16,!0))'
    },
    {
        nome: "página anterior na verificação",
        de: 'o.default.createElement("a",{onClick:function(){n.page-1>0&&i(r(r({},n),{page:n.page-1}))}},"\u276E")',
        para: 'rgApp.seta(o.default,"chevronLeft",(0,c.t)(g,"previous"),function(){n.page-1>0&&i(r(r({},n),{page:n.page-1}))})'
    },
    {
        nome: "próxima página na verificação",
        de: 'o.default.createElement("a",{onClick:function(){n.page<(0,l.getMaxPage)(b)&&i(r(r({},n),{page:n.page+1}))}},"\u276F")',
        para: 'rgApp.seta(o.default,"chevronRight",(0,c.t)(g,"next"),function(){n.page<(0,l.getMaxPage)(b)&&i(r(r({},n),{page:n.page+1}))})'
    },
    {
        nome: "página anterior nos pedidos",
        de: 'd.default.createElement("a",{onClick:function(){Qe>1&&de(Qe-1)}},"\u276E")',
        para: 'rgApp.seta(d.default,"chevronLeft",(0,E.t)(r,"previous"),function(){Qe>1&&de(Qe-1)})'
    },
    {
        nome: "próxima página nos pedidos",
        de: 'd.default.createElement("a",{onClick:function(){Qe<$e&&de(Qe+1)}},"\u276F")',
        para: 'rgApp.seta(d.default,"chevronRight",(0,E.t)(r,"next"),function(){Qe<$e&&de(Qe+1)})'
    },
    {
        nome: "ícone e nome do botão Reciclar",
        de: '(0,E.t)(r,"crRecycleHint")},xe?"\u23F3":"\u267B\uFE0F",',
        para: '(0,E.t)(r,"crRecycleHint")},rgApp.icone(d.default,xe?"clock":"recycle"),(0,E.t)(r,"crRecycle"),'
    },
    {
        nome: "ícone de Exportar whitelist",
        de: '"\uD83D\uDCE5 ",(0,d.t)(r,"exportWhitelist")',
        para: 'rgApp.icone(s.default,"download"),(0,d.t)(r,"exportWhitelist")'
    },
    {
        nome: "ícone de Importar whitelist",
        de: '"\uD83D\uDCE4 ",(0,d.t)(r,"importWhitelist")',
        para: 'rgApp.icone(s.default,"upload"),(0,d.t)(r,"importWhitelist")'
    },
    {
        nome: "ícone de Limpar whitelist",
        de: '"\uD83D\uDDD1\uFE0F ",(0,d.t)(r,"clearWhitelist")',
        para: 'rgApp.icone(s.default,"trash"),(0,d.t)(r,"clearWhitelist")'
    },
    {
        nome: "ícone de Exportar whitelist de pedidos",
        de: '"\uD83D\uDCE5 ",(0,u.t)(a,"exportWhitelist")',
        para: 'rgApp.icone(s.default,"download"),(0,u.t)(a,"exportWhitelist")'
    },
    {
        nome: "ícone de Importar whitelist de pedidos",
        de: '"\uD83D\uDCE4 ",(0,u.t)(a,"importWhitelist")',
        para: 'rgApp.icone(s.default,"upload"),(0,u.t)(a,"importWhitelist")'
    },
    {
        nome: "ícone de Limpar whitelist de pedidos",
        de: '"\uD83D\uDDD1\uFE0F ",(0,u.t)(a,"clearWhitelist")',
        para: 'rgApp.icone(s.default,"trash"),(0,u.t)(a,"clearWhitelist")'
    },
    {
        nome: "ícone de Colar whitelist",
        de: '"\uD83D\uDCCB ",',
        para: 'rgApp.icone(s.default,"clipboard"),'
    },
    {
        nome: "ícone de Adicionar colados",
        de: '"\u2795 ",',
        para: 'rgApp.icone(s.default,"plus"),'
    },
    {
        nome: "ícone da dica da whitelist",
        de: '"\uD83D\uDCA1 ",(0,d.t)(r,"tip")',
        para: 'rgApp.icone(s.default,"bulb"),(0,d.t)(r,"tip")'
    },
    {
        nome: "ícone da dica da whitelist de pedidos",
        de: '"\uD83D\uDCA1 ",(0,u.t)(a,"crTip")',
        para: 'rgApp.icone(s.default,"bulb"),(0,u.t)(a,"crTip")'
    },
    {
        nome: "ícone de carregar a última varredura",
        de: '"\u26A1 ",',
        para: 'rgApp.icone(a.default,"clock"),'
    },
    {
        nome: "ícone da faixa de varredura em andamento",
        de: 's.default.createElement("span",null,(0,m.t)(v,"scanNoticeBanner"))',
        para: 'rgApp.icone(s.default,"clock"),s.default.createElement("span",null,(0,m.t)(v,"scanNoticeBanner"))'
    },
    {
        nome: "ícone da faixa de varredura de pedidos em andamento",
        de: 'd.default.createElement("span",null,(0,E.t)(r,"scanNoticeBanner"))',
        para: 'rgApp.icone(d.default,"clock"),d.default.createElement("span",null,(0,E.t)(r,"scanNoticeBanner"))'
    },
    {
        nome: "ícone da faixa de varredura incompleta",
        de: 'className:"scan-warning-banner scan-incomplete-banner",role:"alert"},',
        para: 'className:"scan-warning-banner scan-incomplete-banner",role:"alert"},rgApp.icone(o.default,"alert"),'
    },
    {
        nome: "aviso do app com ícone, tempo e pausa",
        inicio: 't.Toast=function(e){var t=e.show,',
        fim: 'onClick:l,title:"close"},"×"))}',
        sha256: "8575d041d8c8d11e659090855eb0d0bf5f8cad7a5f17d21461d8c2c6409ff4b7",
        para: 't.Toast=function(e){return rgApp.aviso(a.default,e)}'
    },

    {
        nome: "faixa do projeto na tela inicial",
        de: 'a.default.createElement("section",{className:"launch-screen"},',
        para: 'a.default.createElement("section",{className:"launch-screen"},rgApp.banner(a.default,(0,i.t)(n,"rgBanner"),(0,i.t)(n,"rgTags")),'
    },
    {
        nome: "logotipo do app no padrão dos ícones",
        inicio: 't.Logo=function(){',
        fim: 'rx:"10",fill:"#00FFFF"}))}',
        sha256: "658a67308e65a849fc07f899a6aeb56d30d77f34ce2c7478d56432f029920b66",
        para: 't.Logo=function(){return a.default.createElement("span",{className:"rg-marca"},rgApp.icone(a.default,"logo",20,!0))}'
    },
    {
        nome: "ícone de configurações do app",
        inicio: 't.SettingIcon=function(){',
        fim: 's7,3.141,7,7S30.859,34,27,34z"})))}',
        sha256: "22537beb781683748ee077a92cbac5b887cc9d96f4051f005823cf8ca3b034ee",
        para: 't.SettingIcon=function(){return rgApp.icone(a.default,"sliders",16,!0)}'
    },
    {
        nome: "ícone de proteger conta",
        inicio: 't.UserCheckIcon=function(){',
        fim: 'points:"17 11 19 13 23 9"}))}',
        sha256: "00c08e67c6ab4f5ac029d13e864054a9a5e43c259ea5b8543198b8fd4221d1c8",
        para: 't.UserCheckIcon=function(){return rgApp.icone(a.default,"userCheck",20,!0)}'
    },
    {
        nome: "ícone de retirar a proteção",
        inicio: 't.UserUncheckIcon=function(){',
        fim: '{x1:"23",y1:"8",x2:"18",y2:"13"}))}',
        sha256: "7c09c1769b7e608668a80f6bb73161912fdf84504d001d939db09a79251aad59",
        para: 't.UserUncheckIcon=function(){return rgApp.icone(a.default,"userX",20,!0)}'
    },
    {
        nome: "tempo restante ainda sem estimativa",
        de: '(i/e*(t-e)):"…"',
        para: '(i/e*(t-e)):(0,E.t)(r,"crCalculating")'
    },
    {
        nome: "separador no reciclar recusado",
        de: '(0,E.t)(r,"crRecycleRefused",e)," · ")',
        para: '(0,E.t)(r,"crRecycleRefused",e)," ")'
    },
    {
        nome: "separador no cancelamento sem confirmação",
        de: '(0,E.t)(r,"crCancelFailed",e)," · ")',
        para: '(0,E.t)(r,"crCancelFailed",e)," ")'
    },
    {
        nome: "separador no reenvio que falhou",
        de: '(0,E.t)(r,o,e)," · ")',
        para: '(0,E.t)(r,o,e)," ")'
    },
    {
        nome: "separador na varredura de pedidos parada",
        de: 'Z.current," · ").concat(_)',
        para: 'Z.current," ").concat(_)'
    },
    {
        nome: "separador no resultado da varredura de pedidos",
        de: 'v.join(" · ")',
        para: 'v.join(", ")'
    },
    {
        nome: "separador na fila de pedidos parada",
        de: 'Z.current," · ").concat((0,E.t)(r,"crStoppedDone"',
        para: 'Z.current," ").concat((0,E.t)(r,"crStoppedDone"'
    },
    {
        nome: "separador no total de reciclados",
        de: 'Z.current," · ").concat(l)',
        para: 'Z.current," ").concat(l)'
    },
    {
        nome: "separador entre nome e data do pedido",
        de: '.filter(Boolean).join(" · ")',
        para: '.filter(Boolean).join(". ")'
    },
    ...AJUSTES_DE_TEXTO,
    ...AJUSTES_DE_FONTE,
    ...AJUSTES_DO_CABECALHO
];

const contar = (texto, trecho) => texto.split(trecho).length - 1;

// Devolve o trecho original que o ajuste troca, ou lança um erro com o motivo.
const localizar = (bundle, ajuste) => {
    if (ajuste.de !== undefined) {
        const vezes = contar(bundle, ajuste.de);
        if (vezes !== 1) throw new Error(`âncora encontrada ${vezes} vez(es), esperava 1`);
        return ajuste.de;
    }
    const inicios = contar(bundle, ajuste.inicio);
    const fins = contar(bundle, ajuste.fim);
    if (inicios !== 1 || fins !== 1) throw new Error(`início encontrado ${inicios} vez(es) e fim ${fins} vez(es), esperava 1 de cada`);
    const comeco = bundle.indexOf(ajuste.inicio);
    const final = bundle.indexOf(ajuste.fim) + ajuste.fim.length;
    if (final <= comeco) throw new Error("o fim vem antes do início");
    const trecho = bundle.slice(comeco, final);
    if (sha256(trecho) !== ajuste.sha256) throw new Error("o trecho a trocar mudou");
    return trecho;
};

export const aplicarAjustes = (bundle, ajustes = AJUSTES) => {
    const falhas = [];
    const trocas = [];
    if (bundle.includes("rgApp")) falhas.push('- o bundle já usa o nome "rgApp"');
    for (const ajuste of ajustes) {
        try {
            const trecho = localizar(bundle, ajuste);
            const inicio = bundle.indexOf(trecho);
            trocas.push({ nome: ajuste.nome, inicio, fim: inicio + trecho.length, para: ajuste.para });
        } catch (erro) {
            falhas.push(`- ${ajuste.nome}: ${erro.message}`);
        }
    }
    trocas.sort((a, b) => a.inicio - b.inicio);
    trocas.forEach((troca, i) => {
        if (i && troca.inicio < trocas[i - 1].fim) falhas.push(`- ${troca.nome}: sobrepõe o ajuste "${trocas[i - 1].nome}"`);
    });
    if (falhas.length) throw new Error(`Os ajustes não casam com o bundle do projeto original; nada foi publicado:\n${falhas.join("\n")}`);
    let saida = "";
    let posicao = 0;
    for (const troca of trocas) {
        saida += bundle.slice(posicao, troca.inicio) + troca.para;
        posicao = troca.fim;
    }
    return saida + bundle.slice(posicao);
};
