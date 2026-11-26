using Microsoft.Extensions.Options;
using MongoDB.Driver;
using MamathaMetricsApi.Models;

namespace MamathaMetricsApi.Services;

public class VendasService
{
    private readonly IMongoCollection<VendaDto> _vendasCollection;

    public VendasService(IOptions<MamathaMetricsDatabaseSettings> mamathaMetricsDatabaseSettings)
    {
        var mongoClient = new MongoClient(mamathaMetricsDatabaseSettings.Value.ConnectionString);
        var mongoDatabase = mongoClient.GetDatabase(mamathaMetricsDatabaseSettings.Value.DatabaseName);
        _vendasCollection = mongoDatabase.GetCollection<VendaDto>(mamathaMetricsDatabaseSettings.Value.VendasCollectionName);
    }

    public async Task<List<VendaDto>> GetAsync() =>
        await _vendasCollection.Find(_ => true).ToListAsync();

    public async Task<VendaDto?> GetAsync(string id) =>
        await _vendasCollection.Find(x => x.Id == id).FirstOrDefaultAsync();

    public async Task CreateAsync(VendaDto newVenda)
    {
        if (newVenda.Itens != null && newVenda.Itens.Any())
        {
            newVenda.Total = newVenda.Itens.Sum(i => i.Total);
        }

        await _vendasCollection.InsertOneAsync(newVenda);
    }

    public async Task UpdateAsync(string id, VendaDto updatedVenda) =>
        await _vendasCollection.ReplaceOneAsync(x => x.Id == id, updatedVenda);

    public async Task RemoveAsync(string id) =>
        await _vendasCollection.DeleteOneAsync(x => x.Id == id);
}
