import {test as setup, expect} from '../fixtures/MyFixtures'
import {STORAGE_STATE} from '../playwright.config'
import fs from 'fs'
import path from 'path'

setup('Authenticate as Admin and save storagestate',async ({page,loginpage})=>{
    const authDir=path.dirname(STORAGE_STATE)
    fs.mkdirSync(authDir,{recursive:true});
  
    await loginpage.gotoUrl()
    await loginpage.login(process.env.ADMIN_USERNAME!, process.env.ADMIN_PASSWORD!)
    await expect(page).toHaveURL(/dashboard\/index/)
    await page.context().storageState({path:STORAGE_STATE})
})
