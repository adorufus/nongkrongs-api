class Container {
    constructor() {
        this.services = new Map()
        this.singletons = new Map()
    }

    register(name, factory, options = {}) {
        this.services.set(name, {
            factory,
            singletons: options.singletons || false,
            dependencies: options.dependencies || []
        })
    }

    resolve(name) {
        const serviceConfig = this.services.get(name);

        if (!serviceConfig) {
            throw new Error(`Service ${name} not found`);
        }

        if (serviceConfig.singleton && this.singletons.has(name)) {
            return this.singletons.get(name);
        }

        const dependencies = serviceConfig.dependencies.map(dep => this.resolve(dep));
        const instance = serviceConfig.factory(...dependencies);

        if (serviceConfig.singleton) {
            this.singletons.set(name, instance);
        }

        return instance;
    }
}

module.exports = Container