export default defineEventHandler(async (event) => {
    const body = await readBody(event)

    try {
        const response = await $fetch('http://localhost:8080/api/ollama', {
            method: 'POST',
            body: body
        })

        return {
            statusCode: 200,
            data: response
        }
    } catch (error) {
        throw createError({
            statusCode: 500,
            statusMessage: error?.statusMessage || error?.message || 'Sending message failed'
        })
    }
})
