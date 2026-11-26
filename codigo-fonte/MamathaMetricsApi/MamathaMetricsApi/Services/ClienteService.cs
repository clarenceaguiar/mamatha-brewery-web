using MamathaMetricsApi.Models;
using Microsoft.Extensions.Options;
using MongoDB.Driver;

namespace MamathaMetricsApi.Services
{
    public class ClienteService
    {
        private readonly IMongoCollection<ClienteDto> _clienteCollection;

        public ClienteService(
            IOptions<MamathaMetricsDatabaseSettings> mamathaMetricsDatabaseSettings)
        {
            var mongoClient = new MongoClient(
                mamathaMetricsDatabaseSettings.Value.ConnectionString);

            var mongoDatabase = mongoClient.GetDatabase(
                mamathaMetricsDatabaseSettings.Value.DatabaseName);

            _clienteCollection = mongoDatabase.GetCollection<ClienteDto>(
                mamathaMetricsDatabaseSettings.Value.ClienteCollectionName);
        }

        public async Task<List<ClienteDto>> GetAsync() =>
            await _clienteCollection.Find(_ => true).ToListAsync();

        public async Task<ClienteDto?> GetAsync(string id) =>
            await _clienteCollection.Find(x => x.Id == id).FirstOrDefaultAsync();

        public async Task CreateAsync(ClienteDto newCliente) =>
            await _clienteCollection.InsertOneAsync(newCliente);

        public async Task UpdateAsync(string id, ClienteDto updatedCliente) =>
            await _clienteCollection.ReplaceOneAsync(x => x.Id == id, updatedCliente);

        public async Task RemoveAsync(string id) =>
            await _clienteCollection.DeleteOneAsync(x => x.Id == id);
        public async Task<ClienteDto> GetByNomeAndCpfCnpjAsync(string nome, string cpfCnpj)
        {
            return await _clienteCollection.Find<ClienteDto>(x => x.Nome == nome && x.CpfCnpj == cpfCnpj).FirstOrDefaultAsync();
        }
    }
}
