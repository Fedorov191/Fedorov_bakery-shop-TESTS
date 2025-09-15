import {addCategory, isCategoryExists, removeCategory} from "../src/firebase/firebaseDBService";
import {deleteApp} from 'firebase/app'
import {app} from "../src/configurations/firebase-config";
import products from "../src/configurations/products-config.json";



describe('BakeryShop tests', () => {
    afterAll(async () => {
        await deleteApp(app)
    })
    test('Test: fireBaseDBService.isCategoryExists', async () => {
        await expect(isCategoryExists('bread')).resolves.toBeTruthy();
        await expect(isCategoryExists('beer')).resolves.toBeFalsy();

    })
    test('All categories exist', async () => {
        const names = products.map(p => p.name.split('-')[0])
        const res = await Promise.all(names.map(name => isCategoryExists(name)))
        expect(res.every(Boolean)).toBe(true);
    })
    test('Remove category', async () => {
        await removeCategory('bread')
        await expect(isCategoryExists('bread')).resolves.toBeFalsy();
        const newCat = {categoryName: 'bread'}
        await addCategory(newCat)

    })
    test('Add category', async () => {
        const newCat = {categoryName: 'beer'}
        await addCategory(newCat)

        await expect(isCategoryExists('beer')).resolves.toBeTruthy();
        await removeCategory(newCat.categoryName)
    })

})