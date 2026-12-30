import {test as base,expect} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage'
import {DashboardPage} from '../pages/DashboardPage'
import { LeavePage } from '../pages/LeavePage'
import { BuzzPage } from '../pages/BuzzPage';
import {DirectoryPage} from '../pages/DirectoryPage'

type customfixtures=
{
    loginpage:LoginPage
    dashboardpage:DashboardPage
    leavepage:LeavePage
    buzzpage: BuzzPage;
    directorypage:DirectoryPage;
}

export const test=base.extend<customfixtures>({

    loginpage:async({page},use) =>{
        const loginpage=new LoginPage(page)
        await use(loginpage)
    },
    dashboardpage:async({page},use)=>{
        const dashboardpage=new DashboardPage(page)
        await use(dashboardpage)
    },
    leavepage:async({page},use)=>{
        const leavepage=new LeavePage(page)
        await use(leavepage)
    },
    buzzpage:async({page},use)=>{
        const buzzpage=new BuzzPage(page)
        await use(buzzpage);
    },
    directorypage:async({page},use)=>{
        const directorypage=new DirectoryPage(page)
        await use(directorypage)
    }
})
export {expect} from '@playwright/test'